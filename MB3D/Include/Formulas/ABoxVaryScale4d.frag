#donotrun
// ABoxVaryScale4d
// M3Formulas/ABoxVaryScale4d.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=5, DESCALE=0.2, DEOPTION=5, RSTOP=1024, SIPOWER=2
// Parameters
//   Double    Scale       default 2
//   Boxscale  Min R       default 0.5
//   Double    Fold        default 1
//   Double    Scale vary  default 0
//   Single    R power     default 1
//   Double    W add       default 0
//
// Description:
//
// A 4d "Amazing Box" (invented by TGlad) aka Mandbox variation,
// having a changing scale with iterationcount and a power function
// on the sphere folding:
//
// Scale = Scale + Scale_vary*(abs(Scale)-1)
// x = abs(x+Fold) - abs(x-Fold) - x
// y = abs(y+Fold) - abs(y-Fold) - y
// z = abs(z+Fold) - abs(z-Fold) - z
// w = abs(w+Fold) - abs(w-Fold) - w
// rr = pow(x*x + y*y + z*z + w*w, R_power)
// if rr < sqr(Min_R) then m = Scale/sqr(Min_R) else
// if rr < 1 then m = Scale/rr else m = Scale
// x = x * m + Cx
// y = y * m + Cy
// z = z * m + Cz
// w = w * m + W_add + Cw
// f32(x) = double(float(x))
// exp_x87(x) = e^x the x87 way, NaN for x = +-INFINITY and NaN

#group ABoxVaryScale4d
// Scale
uniform float Scale; slider[-4,2,4]
// Min R
uniform float Min_R; slider[-2,0.5,2]
// Fold
uniform float Fold; slider[-2,1,2]
// Scale vary
uniform float Scale_vary; slider[-2,0,2]
// R power
uniform float R_power; slider[-2,1,2]
// W add
uniform float W_add; slider[-2,0,2]
#group default

float mb3d_aboxvaryscale4d_p_sqr_Min_R;

void mb3d_aboxvaryscale4d_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = abs(x + Fold) - (abs(x - Fold) + x);
	float t2 = abs(z + Fold) - (abs(z - Fold) + z);
	float t3 = abs(y + Fold) - (abs(y - Fold) + y);
	float t4 = abs(w + Fold) - (abs(w - Fold) + w);
	float t5 = t2 * t2 + t3 * t3 + t1 * t1 + t4 * t4;
	float t6 = m3_f32(R_power) == 1.0 ? t5 : m3_exp_x87(log(t5) * R_power);
	bool t7 = it.bFirstIt <= 0;
	float t8 = t7 ? Scale : it.VaryScale;
	float t9 = t8 + (abs(t8) - 1.0) * Scale_vary;
	float t10 = mb3d_aboxvaryscale4d_p_sqr_Min_R <= t6 ? (t6 <= 1.0 ? t9 / t6 : t9) : t9 / mb3d_aboxvaryscale4d_p_sqr_Min_R;
	x = t1 * t10 + it.J1;
	y = t3 * t10 + it.J2;
	z = t2 * t10 + it.J3;
	w = t4 * t10 + W_add + it.J4;
	it.VaryScale = t9;
	it.bFirstIt = !t7 ? it.bFirstIt : it.bFirstIt + 1;
	it.Deriv1 = it.Deriv1 * t10;
}

void mb3d_aboxvaryscale4d_prepare() {
	mb3d_aboxvaryscale4d_p_sqr_Min_R = m3_sqr(max(1e-18, Min_R));
}
