#donotrun
// WeirdCubeIFS
// M3Formulas/WeirdCubeIFS.m3f from github.com/thargor6/mb3d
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
//   Double         Shape modder     default 60
//   Integer        Apply scale+add  default 1
//   3singleangles  WCRot            default 0
// Constants: double const0 = 25, double const1 = 50, double const2 = 999, double const3 = 0.520833333, double const4 = -4, double const5 = 0.67
//
// Surface called "Weird cube". Looks nicer with rotation (-60; 210; 0)
// Similar to Cayley surface but prettier imo.
//
// Added rotation and a customizer...
//
// Equation (from MathWorld) ;
//       25*(x^3*(y+z)+y^3*(x+z)+z^3*(x+y))+50*(x^2*y^2+x^2*z^2+
//       y^2*z^2)-125*(x^2*y*z+y^2*x*z+z^2*x*y)+60*x*y*z-4*(x*y+
//       x*z+y*z)=0
//
// (Intersected with a sphere... it's infinite)
//
// Luca GN 2012

#group WeirdCubeIFS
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
// Shape modder
uniform float Shape_modder; slider[-120,60,120]
// Apply scale+add
uniform int Apply_scale_add; slider[0,1,10]
// WCRot X
uniform float WCRot_X; slider[-180,0,180]
// WCRot Y
uniform float WCRot_Y; slider[-180,0,180]
// WCRot Z
uniform float WCRot_Z; slider[-180,0,180]
#group default

mat3 mb3d_weirdcubeifs_m0;

void mb3d_weirdcubeifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Apply_scale_add == 0;
	float t2 = x * Scale + X_add;
	float t3 = y * Scale + Y_add;
	float t4 = z * Scale + Z_add;
	float t5 = t2 * mb3d_weirdcubeifs_m0[2][0] + t3 * mb3d_weirdcubeifs_m0[2][1] + t4 * mb3d_weirdcubeifs_m0[2][2];
	float t6 = t5 * t5;
	float t7 = t2 * mb3d_weirdcubeifs_m0[0][0] + t3 * mb3d_weirdcubeifs_m0[0][1] + t4 * mb3d_weirdcubeifs_m0[0][2];
	float t8 = t2 * mb3d_weirdcubeifs_m0[1][0] + t3 * mb3d_weirdcubeifs_m0[1][1] + t4 * mb3d_weirdcubeifs_m0[1][2];
	float t9 = t7 * t8;
	float t10 = -4.0 * ((0.520833333 * t6 * Shape_modder + 1.0) * t9);
	bool t11 = t10 >= 0.0;
	float t12 = t8 * t8;
	float t13 = t7 * t5;
	float t14 = -4.0 * ((0.520833333 * t12 * Shape_modder + 1.0) * t13);
	bool t15 = t14 >= 0.0;
	float t16 = t7 * t7;
	float t17 = t8 * t5;
	float t18 = -4.0 * ((0.520833333 * t16 * Shape_modder + 1.0) * t17);
	bool t19 = t18 >= 0.0;
	float t20 = t7 * t17 * Shape_modder;
	bool t21 = t20 >= 0.0;
	float t22 = 25.0 * (t5 * t6 * (t7 + t8));
	bool t23 = t22 >= 0.0;
	float t24 = 25.0 * (t8 * t12 * (t7 + t5));
	bool t25 = t24 >= 0.0;
	float t26 = 25.0 * (t7 * t16 * (t8 + t5));
	bool t27 = t26 >= 0.0;
	float t28 = 50.0 * (t9 * t9 + (t17 * t17 + t13 * t13));
	float t29 = t27 ? t26 + t28 : t28;
	float t30 = t25 ? t24 + t29 : t29;
	float t31 = t23 ? t22 + t30 : t30;
	float t32 = t21 ? t20 + t31 : t31;
	float t33 = t19 ? t18 + t32 : t32;
	float t34 = t15 ? t14 + t33 : t33;
	float t35 = t27 ? 0.0 : -t26;
	float t36 = t25 ? t35 : t35 - t24;
	float t37 = t23 ? t36 : t36 - t22;
	float t38 = t21 ? t37 : t37 - t20;
	float t39 = t19 ? t38 : t38 - t18;
	float t40 = t15 ? t39 : t39 - t14;
	float t41 = 0.67 * (sqrt(sqrt(t11 ? t10 + t34 : t34)) - sqrt(sqrt(t11 ? t40 : t40 - t10)));
	float t42 = sqrt(t16 + (t12 + t6)) - Max_Radius;
	float t43 = t41 <= t42 ? t42 : t41;
	x = t1 ? x : t2;
	y = t1 ? y : t3;
	z = t1 ? z : t4;
	it.Rout = t1 ? t43 / Scale : t43;
	it.VaryScale = t1 ? it.VaryScale : it.VaryScale * Scale;
}

void mb3d_weirdcubeifs_prepare() {
	mb3d_weirdcubeifs_m0 = m3_rot3(WCRot_X, WCRot_Y, WCRot_Z);
}
