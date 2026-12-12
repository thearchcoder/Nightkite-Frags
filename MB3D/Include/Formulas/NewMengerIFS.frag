#donotrun
// NewMengerIFS
// M3Formulas/NewMengerIFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=20, SSE2
// Parameters
//   Double         MengerScale      default 3
//   2doubles       Scale            default 2
//   2doubles       Z add            default 0
//   Double         Y add            default 0
//   Double         X add            default 0
//   Double         MengerDivisor    default 3
//   Integer        Apply scale+add  default 1
//   Double         XOff             default 0
//   Double         YOff             default 0
//   Double         ZOff             default 0
//   Integer        MaxIter (<32)    default 4
//   3singleangles  Rotation         default 0
//   Double         MengerReCenter   default 1.5
// Constants: double const0 = 0.5, double const1 = 3, double const2 = 1.5
// Has a loop
// Loop unrolled, fixed trip count
//
// Fractal formula by Twinbee and Knighty.
// It has an unusual form, so it cannot be expressed in a "normal" way,
// (for hybrids with other IFS / escapetime formulas)
// but it's possible to implement it as a DIFS shape.
// Very unique shapes are generated!
//
// Luca GN 2012
// mod_trunc(a, b) = C fmod(a, b) = a - b * trunc(a / b), sign of a

#group NewMengerIFS
// MengerScale
uniform float MengerScale; slider[-6,3,6]
// Scale
uniform float Scale; slider[-4,2,4]
// Z add
uniform float Z_add; slider[-2,0,2]
// Y add
uniform float Y_add; slider[-2,0,2]
// X add
uniform float X_add; slider[-2,0,2]
// MengerDivisor
uniform float MengerDivisor; slider[-6,3,6]
// Apply scale+add
uniform int Apply_scale_add; slider[0,1,10]
// XOff
uniform float XOff; slider[-2,0,2]
// YOff
uniform float YOff; slider[-2,0,2]
// ZOff
uniform float ZOff; slider[-2,0,2]
// MaxIter (<32)
uniform int MaxIter_32; slider[0,4,10]
// Rotation X
uniform float Rotation_X; slider[-180,0,180]
// Rotation Y
uniform float Rotation_Y; slider[-180,0,180]
// Rotation Z
uniform float Rotation_Z; slider[-180,0,180]
// MengerReCenter
uniform float MengerReCenter; slider[-3,1.5,3]
#group default

mat3 mb3d_newmengerifs_m0;

void mb3d_newmengerifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Apply_scale_add == 0;
	float t2 = x * Scale + X_add;
	float t3 = y * Scale + Y_add;
	float t4 = z * Scale + Z_add;
	float t5 = 0.5 * t2 + 0.5;
	float t6 = t5 * MengerDivisor;
	int t7 = MaxIter_32 & 31;
	float t8 = abs(t5 - 0.5) - 0.5;
	float t9 = 0.5 * t3 + 0.5;
	float t10 = abs(t9 - 0.5) - 0.5;
	float t11 = 0.5 * t4 + 0.5;
	float t12 = abs(t11 - 0.5) - 0.5;
	float t13 = t10 < t12 ? t12 : t10;
	float t14 = t11 * MengerDivisor;
	float t15 = t9 * MengerDivisor;
	float tmp42 = 1.0;
	int edx = t7 != 0 ? t7 : 1;
	float st0 = t8 < t13 ? t13 : t8;
	for (;;) {
		int t28 = edx - 1;
		if (t28 <= 0) break;
		float t29 = 0.5 - abs(m3_mod_trunc(t6 * tmp42, MengerDivisor) - MengerReCenter) + XOff;
		float t30 = 0.5 - abs(m3_mod_trunc(t15 * tmp42, MengerDivisor) - MengerReCenter) + YOff;
		float t31 = 0.5 - abs(m3_mod_trunc(t14 * tmp42, MengerDivisor) - MengerReCenter) + ZOff;
		float t32 = t29 * mb3d_newmengerifs_m0[0][0] + t30 * mb3d_newmengerifs_m0[0][1] + t31 * mb3d_newmengerifs_m0[0][2];
		float t33 = t29 * mb3d_newmengerifs_m0[1][0] + t30 * mb3d_newmengerifs_m0[1][1] + t31 * mb3d_newmengerifs_m0[1][2];
		float t34 = t32 < t33 ? t33 : t32;
		float t35 = t29 * mb3d_newmengerifs_m0[2][0] + t30 * mb3d_newmengerifs_m0[2][1] + t31 * mb3d_newmengerifs_m0[2][2];
		float t36 = t32 < t35 ? t35 : t32;
		float t37 = t33 < t35 ? t35 : t33;
		float t38 = t36 < t37 ? t36 : t37;
		float t39 = (t34 < t38 ? t34 : t38) / tmp42;
		tmp42 = MengerScale * tmp42;
		edx = t28;
		st0 = t39 < st0 ? st0 : t39;
	}
	float t16 = 0.5 - abs(m3_mod_trunc(t6 * tmp42, MengerDivisor) - MengerReCenter) + XOff;
	float t17 = 0.5 - abs(m3_mod_trunc(t15 * tmp42, MengerDivisor) - MengerReCenter) + YOff;
	float t18 = 0.5 - abs(m3_mod_trunc(t14 * tmp42, MengerDivisor) - MengerReCenter) + ZOff;
	float t19 = t16 * mb3d_newmengerifs_m0[0][0] + t17 * mb3d_newmengerifs_m0[0][1] + t18 * mb3d_newmengerifs_m0[0][2];
	float t20 = t16 * mb3d_newmengerifs_m0[1][0] + t17 * mb3d_newmengerifs_m0[1][1] + t18 * mb3d_newmengerifs_m0[1][2];
	float t21 = t19 < t20 ? t20 : t19;
	float t22 = t16 * mb3d_newmengerifs_m0[2][0] + t17 * mb3d_newmengerifs_m0[2][1] + t18 * mb3d_newmengerifs_m0[2][2];
	float t23 = t19 < t22 ? t22 : t19;
	float t24 = t20 < t22 ? t22 : t20;
	float t25 = t23 < t24 ? t23 : t24;
	float t26 = (t21 < t25 ? t21 : t25) / tmp42;
	float t27 = t26 < st0 ? st0 : t26;
	x = t1 ? x : t2;
	y = t1 ? y : t3;
	z = t1 ? z : t4;
	it.Rout = t1 ? t27 / Scale : t27;
	it.VaryScale = t1 ? it.VaryScale : it.VaryScale * Scale;
}

void mb3d_newmengerifs_prepare() {
	mb3d_newmengerifs_m0 = m3_rot3(Rotation_X, Rotation_Y, Rotation_Z);
}
