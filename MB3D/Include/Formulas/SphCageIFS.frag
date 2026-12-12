#donotrun
// SphCageIFS
// M3Formulas/SphCageIFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=20, SSE2
// Parameters
//   Double    SphRadius           default 0.5
//   2doubles  Scale               default 1
//   2doubles  Z add               default 0
//   Double    Y add               default 0
//   Double    X add               default 0
//   Double    CageRadius          default 0.01
//   Integer   Apply scale+add     default 1
//   Integer   Parals (2 to 1000)  default 8
//   Integer   Merids              default 20
// Constants: double const0 = 0.159154943, double const1 = 6.283185307, double const2 = 1.57079632675, double const3 = 2
// Has a loop
//
// Draws a cage of toruses, they are of two different styles like in "world maps";
// Torus style 1; All equal toruses (meridians)
// Torus style 2; Different radius toruses (parallels) - forced to stay in interval 2 ... 1000
//
// The effect is very accurate, unfortunately parallels tend to slow down the formula for high orders, so be careful.
// Meridians are fast for all orders, because I use polyfold to get them.
//
// Luca GN 2012
// roundEven(x) rounds to nearest, ties to even (x87 default)

#group SphCageIFS
// SphRadius
uniform float SphRadius; slider[-2,0.5,2]
// Scale
uniform float Scale; slider[-2,1,2]
// Z add
uniform float Z_add; slider[-2,0,2]
// Y add
uniform float Y_add; slider[-2,0,2]
// X add
uniform float X_add; slider[-2,0,2]
// CageRadius
uniform float CageRadius; slider[-2,0.01,2]
// Apply scale+add
uniform int Apply_scale_add; slider[0,1,10]
// Parals (2 to 1000)
uniform int Parals_2_to_1000; slider[0,8,16]
// Merids
uniform int Merids; slider[0,20,40]
#group default

void mb3d_sphcageifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Apply_scale_add == 0;
	float t2 = x * Scale + X_add;
	float t3 = y * Scale + Y_add;
	float t4 = z * Scale + Z_add;
	float t5 = sqrt(t2 * t2 + t3 * t3);
	float t6 = SphRadius * SphRadius;
	int t7 = Parals_2_to_1000 >= 2 ? Parals_2_to_1000 : 2;
	int t8 = t7 <= 1000 ? t7 : 1000;
	float t9 = 2.0 * (SphRadius / float(t8));
	float t10 = 6.283185307 * (roundEven(0.159154943 * (1.57079632675 - atan(t2, t3)) * float(Merids)) / float(Merids));
	float t11 = cos(t10);
	float t12 = sin(t10);
	float t13 = t2 * t11 + t3 * t12;
	float t14 = sqrt(t13 * t13 + t4 * t4) - SphRadius;
	float t15 = t2 * t12 - t3 * t11;
	float tmp44 = abs(t4) - SphRadius;
	float tmp28 = -SphRadius;
	int edx = int(uint(t8) >> 1);
	float st0 = sqrt(t14 * t14 + t15 * t15) - CageRadius;
	for (;;) {
		int t21 = edx - 1;
		if (t21 <= 0) break;
		float t22 = t9 + tmp44;
		float t23 = t9 + tmp28;
		float t24 = t5 - sqrt(t6 - t23 * t23);
		float t25 = sqrt(t24 * t24 + t22 * t22) - CageRadius;
		tmp44 = t22;
		tmp28 = t23;
		edx = t21;
		st0 = t25 <= st0 ? t25 : st0;
	}
	float t16 = t9 + tmp28;
	float t17 = t5 - sqrt(t6 - t16 * t16);
	float t18 = t9 + tmp44;
	float t19 = sqrt(t17 * t17 + t18 * t18) - CageRadius;
	float t20 = t19 <= st0 ? t19 : st0;
	x = t1 ? x : t2;
	y = t1 ? y : t3;
	z = t1 ? z : t4;
	it.Rout = t1 ? t20 / Scale : t20;
	it.VaryScale = t1 ? it.VaryScale : it.VaryScale * Scale;
}
