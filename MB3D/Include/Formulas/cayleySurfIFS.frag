#donotrun
// cayleySurfIFS
// M3Formulas/cayleySurfIFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=20, SSE2
// Parameters
//   Double         Max Radius       default 1.5
//   2doubles       Scale            default 2
//   2doubles       Z add            default 0
//   Double         Y add            default 0
//   Double         X add            default 0
//   Double         X2Y mul          default 1.6
//   Integer        Apply scale+add  default 1
//   3singleangles  CayleyRot        default -90
// Constants: double const0 = 3
//
// Cayley's surface. Added rotation and a customizer...
//
// Equation;
//   -abs(x2ymul) * (x*x*y + x*x*z + y*y*x + y*y*z + z*z*y + z*z*x)
//   +2*(x*y + x*z + y*z) = 0
//
// (Intersected with a sphere... it's infinite)
//
// Luca GN 2012

#group cayleySurfIFS
// Max Radius
uniform float Max_Radius; slider[-3,1.5,3]
// Scale
uniform float Scale; slider[-4,2,4]
// Z add
uniform float Z_add; slider[-2,0,2]
// Y add
uniform float Y_add; slider[-2,0,2]
// X add
uniform float X_add; slider[-2,0,2]
// X2Y mul
uniform float X2Y_mul; slider[-3.2,1.6,3.2]
// Apply scale+add
uniform int Apply_scale_add; slider[0,1,10]
// CayleyRot X
uniform float CayleyRot_X; slider[-180,-90,180]
// CayleyRot Y
uniform float CayleyRot_Y; slider[-180,-90,180]
// CayleyRot Z
uniform float CayleyRot_Z; slider[-180,-90,180]
#group default

mat3 mb3d_cayleysurfifs_m0;

void mb3d_cayleysurfifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Apply_scale_add == 0;
	float t2 = x * Scale + X_add;
	float t3 = y * Scale + Y_add;
	float t4 = z * Scale + Z_add;
	float t5 = t2 * mb3d_cayleysurfifs_m0[1][0] + t3 * mb3d_cayleysurfifs_m0[1][1] + t4 * mb3d_cayleysurfifs_m0[1][2];
	float t6 = t2 * mb3d_cayleysurfifs_m0[2][0] + t3 * mb3d_cayleysurfifs_m0[2][1] + t4 * mb3d_cayleysurfifs_m0[2][2];
	float t7 = t5 * t6;
	float t8 = t7 + t7;
	bool t9 = t8 >= 0.0;
	float t10 = t2 * mb3d_cayleysurfifs_m0[0][0] + t3 * mb3d_cayleysurfifs_m0[0][1] + t4 * mb3d_cayleysurfifs_m0[0][2];
	float t11 = t10 * t6;
	float t12 = t11 + t11;
	bool t13 = t12 >= 0.0;
	float t14 = t10 * t5;
	float t15 = t14 + t14;
	bool t16 = t15 >= 0.0;
	float t17 = t6 * t6;
	float t18 = t17 * t10;
	bool t19 = t18 >= 0.0;
	float t20 = t17 * t5;
	bool t21 = t20 >= 0.0;
	float t22 = t5 * t5;
	float t23 = t22 * t6;
	bool t24 = t23 >= 0.0;
	float t25 = t22 * t10;
	bool t26 = t25 >= 0.0;
	float t27 = t10 * t10;
	float t28 = t27 * t6;
	bool t29 = t28 >= 0.0;
	float t30 = t27 * t5;
	bool t31 = t30 >= 0.0;
	float t32 = t31 ? t30 : 0.0;
	float t33 = t29 ? t28 + t32 : t32;
	float t34 = t26 ? t25 + t33 : t33;
	float t35 = t24 ? t23 + t34 : t34;
	float t36 = t21 ? t20 + t35 : t35;
	float t37 = abs((t19 ? t18 + t36 : t36) * X2Y_mul);
	float t38 = t16 ? t37 : t37 - t15;
	float t39 = t13 ? t38 : t38 - t12;
	float t40 = t31 ? 0.0 : -t30;
	float t41 = t29 ? t40 : t40 - t28;
	float t42 = t26 ? t41 : t41 - t25;
	float t43 = t24 ? t42 : t42 - t23;
	float t44 = t21 ? t43 : t43 - t20;
	float t45 = abs((t19 ? t44 : t44 - t18) * X2Y_mul);
	float t46 = t16 ? t15 + t45 : t45;
	float t47 = t13 ? t12 + t46 : t46;
	float t48 = 3.0 * (sqrt(sqrt(t9 ? t39 : t39 - t8)) - sqrt(sqrt(t9 ? t8 + t47 : t47)));
	float t49 = sqrt(t27 + (t22 + t17)) - Max_Radius;
	float t50 = t48 <= t49 ? t49 : t48;
	x = t1 ? x : t2;
	y = t1 ? y : t3;
	z = t1 ? z : t4;
	it.Rout = t1 ? t50 / Scale : t50;
	it.VaryScale = t1 ? it.VaryScale : it.VaryScale * Scale;
}

void mb3d_cayleysurfifs_prepare() {
	mb3d_cayleysurfifs_m0 = m3_rot3(CayleyRot_X, CayleyRot_Y, CayleyRot_Z);
}
