#donotrun
// trifoliumIFS
// M3Formulas/trifoliumIFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=20, SSE2
// Parameters
//   Double         Petal fix 1      default 16
//   2doubles       Scale            default 2
//   2doubles       Z add            default 0
//   Double         Y add            default 0
//   Double         X add            default 3
//   Double         Petal fix 2      default 1
//   Integer        Apply scale+add  default 1
//   3singleangles  TFRot            default 0
//   Double         OTrapOnDist      default 0.1
//   Double         OTrapOnIts       default 0.1
//   Double         OTrapOffset      default -1
// Constants: double const0 = -3, double const1 = 0.5, double const2 = 5
//
// 3D solid inspired from the trifolium curve.
// Negative petal fix will show a "negative flower".
//
// Equation;
//       (x^2 + y^2)^2 + abs(b z^3) = a x (x^2 - 3 y^2)
//
// Luca GN 2012

#group trifoliumIFS
// Petal fix 1
uniform float Petal_fix_1; slider[-32,16,32]
// Scale
uniform float Scale; slider[-4,2,4]
// Z add
uniform float Z_add; slider[-2,0,2]
// Y add
uniform float Y_add; slider[-2,0,2]
// X add
uniform float X_add; slider[-6,3,6]
// Petal fix 2
uniform float Petal_fix_2; slider[-2,1,2]
// Apply scale+add
uniform int Apply_scale_add; slider[0,1,10]
// TFRot X
uniform float TFRot_X; slider[-180,0,180]
// TFRot Y
uniform float TFRot_Y; slider[-180,0,180]
// TFRot Z
uniform float TFRot_Z; slider[-180,0,180]
// OTrapOnDist
uniform float OTrapOnDist; slider[-2,0.1,2]
// OTrapOnIts
uniform float OTrapOnIts; slider[-2,0.1,2]
// OTrapOffset
uniform float OTrapOffset; slider[-2,-1,2]
#group default

mat3 mb3d_trifoliumifs_m0;

void mb3d_trifoliumifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Apply_scale_add == 0;
	float t2 = x * Scale + X_add;
	float t3 = y * Scale + Y_add;
	float t4 = z * Scale + Z_add;
	float t5 = t2 * mb3d_trifoliumifs_m0[0][0] + t3 * mb3d_trifoliumifs_m0[0][1] + t4 * mb3d_trifoliumifs_m0[0][2];
	float t6 = t5 * t5;
	float t7 = t2 * mb3d_trifoliumifs_m0[1][0] + t3 * mb3d_trifoliumifs_m0[1][1] + t4 * mb3d_trifoliumifs_m0[1][2];
	float t8 = t7 * t7;
	float t9 = t5 * (t6 - 3.0 * t8) * Petal_fix_2;
	bool t10 = t9 >= 0.0;
	float t11 = t6 + t8;
	float t12 = t2 * mb3d_trifoliumifs_m0[2][0] + t3 * mb3d_trifoliumifs_m0[2][1] + t4 * mb3d_trifoliumifs_m0[2][2];
	float t13 = t12 * t12;
	float t14 = t11 * t11 + abs(t13 * t12 * Petal_fix_1);
	float t15 = 0.5 * (sqrt(sqrt(t10 ? t9 + t14 : t14)) - sqrt(sqrt(t10 ? 0.0 : -t9)));
	float t16 = abs(t12) - 5.0;
	float t17 = t15 <= t16 ? t16 : t15;
	x = t1 ? x : t2;
	y = t1 ? y : t3;
	z = t1 ? z : t4;
	it.Rout = t1 ? t17 / Scale : t17;
	it.VaryScale = t1 ? it.VaryScale : it.VaryScale * Scale;
	it.Dfree1 = abs(sqrt(t11 + t13) * OTrapOnDist + float(it.ItResultI) * OTrapOnIts + OTrapOffset);
}

void mb3d_trifoliumifs_prepare() {
	mb3d_trifoliumifs_m0 = m3_rot3(TFRot_X, TFRot_Y, TFRot_Z);
}
