#donotrun
// NewMenger2IFS
// M3Formulas/NewMenger2IFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=20, SSE2
// Parameters
//   Double         MengerScale       default 3
//   2doubles       Scale             default 2
//   2doubles       Z add             default 0
//   Double         Y add             default 0
//   Double         X add             default 0
//   Double         MengerDivisor     default 3
//   Integer        Apply s+a/AddIts  default 1
//   Double         XOff              default 0.75
//   Double         YOff              default 0
//   Double         ZOff              default 0
//   Integer        MaxIter (<32)     default 4
//   3singleangles  Rotation          default 0
//   Double         MengerReCenter    default 1.5
// Constants: double const0 = 0.5, double const1 = 3, double const2 = 1.5
// Has a loop
// Loop unrolled, fixed trip count
//
// Fractal formula by Twinbee and Knighty, modified by me:
//
//  d1=min(rag(pp.x,pp.z)-pp.y*offz-pp.y2*offy-offx, (... the same goes for other axis)
//
// A Menger with cylindrical holes!
//
// It has an unusual form, so it cannot be expressed in a "normal" way,
// (for hybrids with other IFS / escapetime formulas)
// but it's possible to implement it as a DIFS shape.
// Very unique shapes are generated!
//
// Luca GN 2012
// mod_trunc(a, b) = C fmod(a, b) = a - b * trunc(a / b), sign of a

#group NewMenger2IFS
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
// Apply s+a/AddIts
uniform int Apply_s_a_AddIts; slider[0,1,10]
// XOff
uniform float XOff; slider[-2,0.75,2]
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

mat3 mb3d_newmenger2ifs_m0;

void mb3d_newmenger2ifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Apply_s_a_AddIts == 0;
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
	float t14 = abs(ZOff) + 1.0 + abs(YOff);
	float t15 = t11 * MengerDivisor;
	float t16 = t9 * MengerDivisor;
	float tmp42 = 1.0;
	int edx = t7 != 0 ? t7 : 1;
	float st0 = t8 < t13 ? t13 : t8;
	for (;;) {
		int t32 = edx - 1;
		if (t32 <= 0) break;
		float t33 = m3_mod_trunc(t6 * tmp42, MengerDivisor) - MengerReCenter;
		float t34 = m3_mod_trunc(t16 * tmp42, MengerDivisor) - MengerReCenter;
		float t35 = m3_mod_trunc(t15 * tmp42, MengerDivisor) - MengerReCenter;
		float t36 = t33 * mb3d_newmenger2ifs_m0[0][0] + t34 * mb3d_newmenger2ifs_m0[0][1] + t35 * mb3d_newmenger2ifs_m0[0][2];
		float t37 = t36 * t36;
		float t38 = t33 * mb3d_newmenger2ifs_m0[1][0] + t34 * mb3d_newmenger2ifs_m0[1][1] + t35 * mb3d_newmenger2ifs_m0[1][2];
		float t39 = t38 * t38;
		float t40 = t33 * mb3d_newmenger2ifs_m0[2][0] + t34 * mb3d_newmenger2ifs_m0[2][1] + t35 * mb3d_newmenger2ifs_m0[2][2];
		float t41 = sqrt(t37 + t39) - ZOff * t40 * t40 - abs(t40) * YOff - XOff;
		float t42 = t40 * t40;
		float t43 = sqrt(t37 + t42) - ZOff * t38 * t38 - abs(t38) * YOff - XOff;
		float t44 = sqrt(t42 + t39) - ZOff * t36 * t36 - abs(t36) * YOff - XOff;
		float t45 = t43 < t44 ? t43 : t44;
		float t46 = -((t41 < t45 ? t41 : t45) / t14 / tmp42);
		tmp42 = MengerScale * tmp42;
		edx = t32;
		st0 = t46 < st0 ? st0 : t46;
	}
	float t17 = m3_mod_trunc(t6 * tmp42, MengerDivisor) - MengerReCenter;
	float t18 = m3_mod_trunc(t16 * tmp42, MengerDivisor) - MengerReCenter;
	float t19 = m3_mod_trunc(t15 * tmp42, MengerDivisor) - MengerReCenter;
	float t20 = t17 * mb3d_newmenger2ifs_m0[0][0] + t18 * mb3d_newmenger2ifs_m0[0][1] + t19 * mb3d_newmenger2ifs_m0[0][2];
	float t21 = t20 * t20;
	float t22 = t17 * mb3d_newmenger2ifs_m0[1][0] + t18 * mb3d_newmenger2ifs_m0[1][1] + t19 * mb3d_newmenger2ifs_m0[1][2];
	float t23 = t22 * t22;
	float t24 = t17 * mb3d_newmenger2ifs_m0[2][0] + t18 * mb3d_newmenger2ifs_m0[2][1] + t19 * mb3d_newmenger2ifs_m0[2][2];
	float t25 = sqrt(t21 + t23) - ZOff * t24 * t24 - abs(t24) * YOff - XOff;
	float t26 = t24 * t24;
	float t27 = sqrt(t21 + t26) - ZOff * t22 * t22 - abs(t22) * YOff - XOff;
	float t28 = sqrt(t26 + t23) - ZOff * t20 * t20 - abs(t20) * YOff - XOff;
	float t29 = t27 < t28 ? t27 : t28;
	float t30 = -((t25 < t29 ? t25 : t29) / t14 / tmp42);
	float t31 = t30 < st0 ? st0 : t30;
	x = t1 ? x : t2;
	y = t1 ? y : t3;
	z = t1 ? z : t4;
	it.Rout = t1 ? t31 / Scale : t31;
	it.VaryScale = t1 ? it.VaryScale : it.VaryScale * Scale;
}

void mb3d_newmenger2ifs_prepare() {
	mb3d_newmenger2ifs_m0 = m3_rot3(Rotation_X, Rotation_Y, Rotation_Z);
}
