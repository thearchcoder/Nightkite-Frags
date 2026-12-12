#donotrun
// Quad3Db
// M3Formulas/Quad3Db.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DESCALE=1, SIPOWER=2
// Parameters
//   Double   X mul              default 1
//   Double   Y mul              default 2
//   Double   Z mul              default 2
//   Double   HRadius            default 0
//   Double   ZRadius            default 1
//   Integer  Variants (0...63)  default 40
//
// Description:
//
// Quadratic 3D plus variations (optional), that may transform the fractal into
// burning ship-like customized variants.

#group Quad3Db
// X mul
uniform float X_mul; slider[-2,1,2]
// Y mul
uniform float Y_mul; slider[-4,2,4]
// Z mul
uniform float Z_mul; slider[-4,2,4]
// HRadius
uniform float HRadius; slider[-2,0,2]
// ZRadius
uniform float ZRadius; slider[-2,1,2]
// Variants (0...63)
uniform int Variants_0_63; slider[0,40,80]
#group default

void mb3d_quad3db_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float xx = x * x;
	float yy = y * y;
	float t1 = xx + (yy + HRadius);
	int t2 = Variants_0_63 & 0xFFFF0000;
	int t3 = (t2 | (Variants_0_63 & 3)) & 65535;
	bool t4 = t3 == 0;
	bool t5 = ((t3 - 1) & 65535) == 0;
	bool t6 = !t4 && !t5;
	bool t7 = ((t3 - 2) & 65535) == 0;
	bool t8 = t4 || t5 || (t6 && t7);
	int t9 = Variants_0_63 & 65535;
	int t10 = t2 | (int(uint(t9) >> 2) & 65535);
	int t11 = ((t10 & 0xFFFF0000) | (t10 & 3)) & 65535;
	bool t12 = t11 == 0;
	bool t13 = ((t11 - 1) & 65535) == 0;
	bool t14 = !t12 && !t13;
	bool t15 = ((t11 - 2) & 65535) == 0;
	bool t16 = t12 || t13 || (t14 && t15);
	int t17 = t2 | (int(uint(t9) >> 4) & 65535);
	int t18 = ((t17 & 0xFFFF0000) | (t17 & 3)) & 65535;
	bool t19 = t18 == 0;
	bool t20 = ((t18 - 1) & 65535) == 0;
	bool t21 = !t19 && !t20;
	bool t22 = ((t18 - 2) & 65535) == 0;
	bool t23 = t19 || t20 || (t21 && t22);
	bool t24 = t1 > 0.0 && (t8 || (t6 && !t7)) && (t16 || (t14 && !t15)) && (t23 || (t21 && !t22));
	float t25 = ZRadius - z * z / t1;
	float t26 = (xx - yy) * X_mul * t25;
	float t27 = t26 + it.J1;
	bool t28 = t1 < 0.0;
	float t29 = x * y * Y_mul * t25;
	float t30 = t29 + it.J2;
	float t31 = z * sqrt(t1) * Z_mul;
	float t32 = t31 + it.J3;
	x = t24 ? (t8 ? (t4 ? abs(t26) + it.J1 : t5 ? abs(t27) : abs(t27) - abs(t26 - it.J1) - t26) : t27) : t28 ? 0.0 : it.J1;
	y = t24 ? (t16 ? (t12 ? abs(t29) + it.J2 : t13 ? abs(t30) : abs(t30) - abs(t29 - it.J2) - t29) : t30) : t28 ? 0.0 : it.J2;
	z = t24 ? (t23 ? (t19 ? abs(t31) + it.J3 : t20 ? abs(t32) : abs(t32) - abs(t31 - it.J3) - t31) : t32) : t28 ? 0.0 : it.J3;
}
