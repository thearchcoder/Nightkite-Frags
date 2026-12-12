#donotrun
// _AmazingBoxSSE2
// M3Formulas/_AmazingBoxSSE2.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=3, DESCALE=0.2, DEOPTION=11, RSTOP=1024, SIPOWER=2, SSE2
// Parameters
//   Double     Scale  default 2
//   Boxscale   Min R  default 0.5
//   Folding16  Fold   default 1
// Constants: double const0 = 1, double const1 = 1, double const2 = -1, double const3 = -1
//
// The amazing box formula without adding the C component.
// Use with other formulas in combination.

#group _AmazingBoxSSE2
// Scale
uniform float Scale; slider[-4,2,4]
// Min R
uniform float Min_R; slider[-2,0.5,2]
// Fold
uniform float Fold; slider[-2,1,2]
#group default

float mb3d_amazingboxsse2_p_Scale_div_sqr_Min_R;
float mb3d_amazingboxsse2_p_sqr_Min_R;

void mb3d_amazingboxsse2_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = (-Fold) < x ? x : (-Fold);
	float t2 = t1 < Fold ? t1 : Fold;
	float t3 = t2 + t2 - x;
	float t4 = (-Fold) < z ? z : (-Fold);
	float t5 = t4 < Fold ? t4 : Fold;
	float t6 = t5 + t5 - z;
	float t7 = (-Fold) < y ? y : (-Fold);
	float t8 = t7 < Fold ? t7 : Fold;
	float t9 = t8 + t8 - y;
	float t10 = t3 * t3 + t6 * t6 + t9 * t9;
	float t11 = mb3d_amazingboxsse2_p_sqr_Min_R <= t10 ? (t10 >= 1.0 ? Scale : Scale / t10) : mb3d_amazingboxsse2_p_Scale_div_sqr_Min_R;
	x = t3 * t11;
	y = t9 * t11;
	z = t6 * t11;
	w = w * t11;
}

void mb3d_amazingboxsse2_prepare() {
	mb3d_amazingboxsse2_p_Scale_div_sqr_Min_R = Scale / m3_sqr(max(1e-18, Min_R));
	mb3d_amazingboxsse2_p_sqr_Min_R = m3_sqr(max(1e-18, Min_R));
}
