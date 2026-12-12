#donotrun
// Fuzzy
// M3Formulas/Fuzzy.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DESCALE=1
// Parameters
//   Double  Power         default 8
//   Double  Y multiplier  default -1
// exp_x87(x) = e^x the x87 way, NaN for x = +-INFINITY and NaN

#group Fuzzy
// Power
uniform float Power; slider[-16,8,16]
// Y multiplier
uniform float Y_multiplier; slider[-2,-1,2]
#group default

void mb3d_fuzzy_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = z / sqrt(it.Rout);
	float t2 = (float(it.ItResultI) + 1.0) * Power;
	float t3 = atan(t1, sqrt(1.0 - t1 * t1)) * t2;
	float t4 = m3_exp_x87(log(it.Rout) * (Power - 1.0));
	float t5 = cos(t3) * t4;
	float t6 = t2 * atan(y, x);
	x = t5 * cos(t6) + it.J1;
	y = sin(t6) * t5 * Y_multiplier + it.J2;
	z = it.J3 - sin(t3) * t4;
}
