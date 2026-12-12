#donotrun
// _gnarl3Dfast
// M3Formulas/_gnarl3Dfast.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Double  Strength  default 1.03
//   Double  X step    default 0.1
//   Double  Y step    default 0.1
//   Double  Z step    default 0.1
//   Double  Alpha     default 3
//   Double  Beta      default 2
// Constants: double const0 = 0.3183098861837907, double const1 = 3.141592653589793, double const2 = -5.16737525132345, double const3 = 2.54331059122659, double const4 = -0.557168173477934
//
// Description:
//
// See Gnarl3D, this is a polynomial version,
// faster and accurate (1e-6 MAX error, stopping at x^7)
// - no visible difference in practice!
// No sin() functions are used.
// The numerical coefficients are taken from
// the tables found here:
//
// http://www.geometrictools.com/GTEngine/Include/GteConstants.h
// roundEven(x) rounds to nearest, ties to even (x87 default)
// int(x) x87 conversion, 0x80000000 for NaN or out of range

#group _gnarl3Dfast
// Strength
uniform float Strength; slider[-2.06,1.03,2.06]
// X step
uniform float X_step; slider[-2,0.1,2]
// Y step
uniform float Y_step; slider[-2,0.1,2]
// Z step
uniform float Z_step; slider[-2,0.1,2]
// Alpha
uniform float Alpha; slider[-6,3,6]
// Beta
uniform float Beta; slider[-4,2,4]
#group default

const float mb3d_gnarl3dfast_PI = 3.141592653589793;
const float mb3d_gnarl3dfast_INV_PI = 0.3183098861837907;

void mb3d_gnarl3dfast_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = mb3d_gnarl3dfast_INV_PI * (z * Beta);
	int t2 = int(roundEven(t1));
	int t3 = (t2 & 255) | 0x00600000;
	int t4 = t3 & 1;
	float t5 = t1 - float(t2);
	float t6 = t5 * t5;
	float t7 = t5 * (t6 * ((-0.557168173477934 * t6 + 2.54331059122659) * t6 - 5.16737525132345) + mb3d_gnarl3dfast_PI);
	float t8 = mb3d_gnarl3dfast_INV_PI * (((t4 == 0 ? t7 : -t7) + z) * Alpha);
	int t9 = int(roundEven(t8));
	int t10 = (((t3 & -256) | t4) & -256) | (t9 & 255);
	int t11 = t10 & 1;
	float t12 = t8 - float(t9);
	float t13 = t12 * t12;
	float t14 = t12 * (t13 * ((-0.557168173477934 * t13 + 2.54331059122659) * t13 - 5.16737525132345) + mb3d_gnarl3dfast_PI);
	float t15 = mb3d_gnarl3dfast_INV_PI * ((t11 == 0 ? t14 : -t14) + z);
	int t16 = int(roundEven(t15));
	int t17 = (((t10 & -256) | t11) & -256) | (t16 & 255);
	int t18 = t17 & 1;
	float t19 = t15 - float(t16);
	float t20 = t19 * t19;
	float t21 = t19 * (t20 * ((-0.557168173477934 * t20 + 2.54331059122659) * t20 - 5.16737525132345) + mb3d_gnarl3dfast_PI);
	float t22 = mb3d_gnarl3dfast_INV_PI * (x * Beta);
	int t23 = int(roundEven(t22));
	int t24 = (((t17 & -256) | t18) & -256) | (t23 & 255);
	int t25 = t24 & 1;
	float t26 = t22 - float(t23);
	float t27 = t26 * t26;
	float t28 = t26 * (t27 * ((-0.557168173477934 * t27 + 2.54331059122659) * t27 - 5.16737525132345) + mb3d_gnarl3dfast_PI);
	float t29 = mb3d_gnarl3dfast_INV_PI * (((t25 == 0 ? t28 : -t28) + x) * Alpha);
	int t30 = int(roundEven(t29));
	int t31 = (((t24 & -256) | t25) & -256) | (t30 & 255);
	int t32 = t31 & 1;
	float t33 = t29 - float(t30);
	float t34 = t33 * t33;
	float t35 = t33 * (t34 * ((-0.557168173477934 * t34 + 2.54331059122659) * t34 - 5.16737525132345) + mb3d_gnarl3dfast_PI);
	float t36 = mb3d_gnarl3dfast_INV_PI * ((t32 == 0 ? t35 : -t35) + x);
	int t37 = int(roundEven(t36));
	int t38 = (((t31 & -256) | t32) & -256) | (t37 & 255);
	int t39 = t38 & 1;
	float t40 = t36 - float(t37);
	float t41 = t40 * t40;
	float t42 = t40 * (t41 * ((-0.557168173477934 * t41 + 2.54331059122659) * t41 - 5.16737525132345) + mb3d_gnarl3dfast_PI);
	float t43 = mb3d_gnarl3dfast_INV_PI * (y * Beta);
	int t44 = int(roundEven(t43));
	int t45 = (((t38 & -256) | t39) & -256) | (t44 & 255);
	int t46 = t45 & 1;
	float t47 = t43 - float(t44);
	float t48 = t47 * t47;
	float t49 = t47 * (t48 * ((-0.557168173477934 * t48 + 2.54331059122659) * t48 - 5.16737525132345) + mb3d_gnarl3dfast_PI);
	float t50 = mb3d_gnarl3dfast_INV_PI * (((t46 == 0 ? t49 : -t49) + y) * Alpha);
	int t51 = int(roundEven(t50));
	int t52 = (((t45 & -256) | t46) & -256) | (t51 & 255);
	int t53 = t52 & 1;
	float t54 = t50 - float(t51);
	float t55 = t54 * t54;
	float t56 = t54 * (t55 * ((-0.557168173477934 * t55 + 2.54331059122659) * t55 - 5.16737525132345) + mb3d_gnarl3dfast_PI);
	float t57 = mb3d_gnarl3dfast_INV_PI * ((t53 == 0 ? t56 : -t56) + y);
	int t58 = int(roundEven(t57));
	float t59 = t57 - float(t58);
	float t60 = t59 * t59;
	float t61 = t59 * (t60 * ((-0.557168173477934 * t60 + 2.54331059122659) * t60 - 5.16737525132345) + mb3d_gnarl3dfast_PI);
	x = (x - (t18 == 0 ? t21 : -t21) * X_step) * Strength;
	y = (y - (t39 == 0 ? t42 : -t42) * Y_step) * Strength;
	z = (z - ((((((t52 & -256) | t53) & -256) | (t58 & 255)) & 1) == 0 ? t61 : -t61) * Z_step) * Strength;
}
