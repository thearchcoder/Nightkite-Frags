#donotrun
// greekIFS
// M3Formulas/greekIFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=20, SSE2
// Parameters
//   Double         RadiusMod        default 0.2
//   2doubles       Scale            default 2
//   2doubles       Z add            default 0
//   Double         Y add            default 0
//   Double         X add            default 0
//   Integer        Squared          default 0
//   Integer        Reverse          default 0
//   Integer        Apply scale+add  default 1
//   3singleangles  PlaneRot         default 0
// Constants: double const0 = 0.5
//
// Iso-surface made of a grid of tubes arranged in a "greek spiral" pattern.
// y = y+sign(x)*.5;
// x = max(abs(x),abs(y));
// DE = sqrt(sqr(x- int(x)) + sqr(z)) - tuberad;
//
// Luca GN 2012
// roundEven(x) rounds to nearest, ties to even (x87 default)
// signbit(x) true if the sign bit is set (also for -0.0)

#group greekIFS
// RadiusMod
uniform float RadiusMod; slider[-2,0.2,2]
// Scale
uniform float Scale; slider[-4,2,4]
// Z add
uniform float Z_add; slider[-2,0,2]
// Y add
uniform float Y_add; slider[-2,0,2]
// X add
uniform float X_add; slider[-2,0,2]
// Squared
uniform int Squared; slider[0,0,10]
// Reverse
uniform int Reverse; slider[0,0,10]
// Apply scale+add
uniform int Apply_scale_add; slider[0,1,10]
// PlaneRot X
uniform float PlaneRot_X; slider[-180,0,180]
// PlaneRot Y
uniform float PlaneRot_Y; slider[-180,0,180]
// PlaneRot Z
uniform float PlaneRot_Z; slider[-180,0,180]
#group default

mat3 mb3d_greekifs_m0;

void mb3d_greekifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Apply_scale_add == 0;
	float t2 = x * Scale + X_add;
	float t3 = y * Scale + Y_add;
	float t4 = z * Scale + Z_add;
	float t5 = t2 * mb3d_greekifs_m0[0][0] + t3 * mb3d_greekifs_m0[0][1] + t4 * mb3d_greekifs_m0[0][2];
	bool t6 = Reverse == 0;
	bool t7 = !m3_signbit(t5);
	float t8 = t2 * mb3d_greekifs_m0[1][0] + t3 * mb3d_greekifs_m0[1][1] + t4 * mb3d_greekifs_m0[1][2];
	float t9 = abs((!t6 && !t7) || (t6 && t7) ? t8 - 0.5 : t8 + 0.5);
	float t10 = (abs(t5) <= t9 ? t9 : abs(t5)) - 0.5;
	float t11 = t10 - roundEven(t10);
	float t12 = t2 * mb3d_greekifs_m0[2][0] + t3 * mb3d_greekifs_m0[2][1] + t4 * mb3d_greekifs_m0[2][2];
	float t13 = (Squared == 0 ? sqrt(t11 * t11 + t12 * t12) : abs(t11) <= abs(t12) ? abs(t12) : abs(t11)) - RadiusMod;
	x = t1 ? x : t2;
	y = t1 ? y : t3;
	z = t1 ? z : t4;
	it.Rout = t1 ? t13 / Scale : t13;
	it.VaryScale = t1 ? it.VaryScale : it.VaryScale * Scale;
}

void mb3d_greekifs_prepare() {
	mb3d_greekifs_m0 = m3_rot3(PlaneRot_X, PlaneRot_Y, PlaneRot_Z);
}
