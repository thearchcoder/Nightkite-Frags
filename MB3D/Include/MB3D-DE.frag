#donotrun
// MB3D distance estimate (Calc.pas) for one formula, or a transform then a formula
// Define these before including this file
//   M3W, M3_4D, M3_DIFS        what w is and what kind of formula runs (see MB3D-Library.frag)
//   M3_MODE                    0 analytic 3D, 1 analytic 4D, 2 four point gradient, 3 dIFS
//   M3_RSTOP, M3_DESCALE       R bailout and DE scale
//   MB3D_FORMULA               the formula function
//   MB3D_TRANSFORM (optional)  transform run before MB3D_FORMULA from TransformFrom to TransformTo
//   MB3D_PREPARE (optional)    code that computes values from the settings
// plus the uniforms Iterations, Julia, JuliaC (and JuliaW if M3_JULIA4 is defined)

#ifndef MB3D_PREPARE
#define MB3D_PREPARE
#endif

float m3_eps;

float m3_rr(vec4 z) { return M3_4D ? dot(z, z) : dot(z.xyz, z.xyz); }

void mb3d_run(vec3 p, int limit, bool trap, out int steps, out float rr, out float wd) {
	vec4 z = vec4(p, 0.000001);
	float dz = 1.0;
	m3_init(z);
	if (Julia) {
		m3it.J1 = JuliaC.x; m3it.J2 = JuliaC.y; m3it.J3 = JuliaC.z;
#ifdef M3_JULIA4
		m3it.J4 = JuliaW;
#else
		m3it.J4 = 0.0;
#endif
		m3it.DoJulia = 1;
	}
#if M3_MODE == 3
	m3it.Rold = m3_eps;
	m3it.RStopD = m3_eps;
	float md = 65535.0;
	rr = 0.0;
#else
	rr = m3_rr(z);
	m3it.Rout = rr;
#endif
	steps = 0;
	for (int j = 0; j < limit; j++) {
		steps = j + 1;
#ifdef MB3D_TRANSFORM
		if (j >= TransformFrom && j <= TransformTo) {
			if (!M3_DIFS) m3it.Rold = m3_rr(z);
			MB3D_TRANSFORM(z.x, z.y, z.z, M3W, m3it);
			m3it.ItResultI++;
			if (!M3_DIFS) m3it.Rout = m3_rr(z);
#if M3_MODE != 3
			rr = m3_rr(z);
			if (!(rr <= M3_RSTOP)) break;
#endif
		}
#endif
		if (!M3_DIFS) m3it.Rold = m3_rr(z);
		MB3D_FORMULA(z.x, z.y, z.z, M3W, m3it);
		m3it.ItResultI++;
		if (!M3_DIFS) m3it.Rout = m3_rr(z);
		if (trap) orbitTrap = min(orbitTrap, abs(vec4(z.xyz, dot(z.xyz, z.xyz))));
#if M3_MODE == 3
		md = min(md, m3it.Rout / m3it.VaryScale);
#else
		rr = m3_rr(z);
		if (!(rr <= M3_RSTOP)) break;
#endif
	}
#if M3_MODE == 3
	rr = md;
#endif
#if M3_MODE == 1
	wd = abs(m3it.Deriv1);
#else
	wd = abs(dz);
#endif
}

float DE(vec3 p) {
	MB3D_PREPARE
	m3_eps = max(0.5 * minDist, 0.00001 * max(1.0, length(p)));
	int steps;
	float rr;
	float wd;
	mb3d_run(p, Iterations, true, steps, rr, wd);
	float de;
#if M3_MODE == 3
	de = rr;
#elif M3_MODE == 2
	if ((steps >= Iterations && rr <= M3_RSTOP) || !(rr > 1.0)) {
		de = 0.0;
	} else {
		int s2;
		float w2;
		vec3 r;
		mb3d_run(p + vec3(m3_eps, 0.0, 0.0), steps, false, s2, r.x, w2);
		mb3d_run(p + vec3(0.0, m3_eps, 0.0), steps, false, s2, r.y, w2);
		mb3d_run(p + vec3(0.0, 0.0, m3_eps), steps, false, s2, r.z, w2);
		de = rr * log(rr) / max(length((r - rr) / m3_eps), 1e-30) * M3_DESCALE;
	}
#else
	de = sqrt(rr) / wd * M3_DESCALE;
#endif
	if (isnan(de) || isinf(de)) de = m3_eps;
	return de;
}
