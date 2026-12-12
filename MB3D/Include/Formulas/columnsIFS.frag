#donotrun
// columnsIFS
// M3Formulas/columnsIFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=20, SSE2
// Parameters
//   Double    ColR + Style            default 0.1
//   Double    ColDist                 default 0.25
//   Double    Height                  default 1
//   2doubles  Scale                   default 2
//   Double    Z add                   default 0
//   Double    Y add                   default 0
//   Double    X add                   default 2
//   Double    Barrel or x2            default 0
//   Integer   #Iterations (max 1000)  default 6
//   Double    Asymmetry               default 1
//   Double    Delta 1                 default 3
//   Double    Delta 2                 default 0
//   Integer   apply scale+add         default 1
// Constants: double const0 = 0.5, double const1 = 0.7071067811865476
// Has a loop
//
// Plots a rectangular arrangement of vertical cylinders, useful to create quickly temples or something.
// Has some tricks added for different styles!
// "ColR"; NEG. values will generate square columns.
// POS. values will generate rounded ones.
// "ColDist"; Makes the columns less close.
// "Delta"; Change the "rectangle size" in some way.
// "Barrel or x2"; NEG. values will generate ...
//  -> barrel-style columns if ColR > 0. This modifier is also affected by ColDist (to get also a neg barrel effect).
//  -> pyramidal columns if ColR < 0. This modifier is also affected by ColDist.
// POS. values will generate a double list of columns.
//
// Luca GN 2012
// signbit(x) true if the sign bit is set (also for -0.0)

#group columnsIFS
// ColR + Style
uniform float ColR_Style; slider[-2,0.1,2]
// ColDist
uniform float ColDist; slider[-2,0.25,2]
// Height
uniform float Height; slider[-2,1,2]
// Scale
uniform float Scale; slider[-4,2,4]
// Z add
uniform float Z_add; slider[-2,0,2]
// Y add
uniform float Y_add; slider[-2,0,2]
// X add
uniform float X_add; slider[-4,2,4]
// Barrel or x2
uniform float Barrel_or_x2; slider[-2,0,2]
// #Iterations (max 1000)
uniform int Iterations_max_1000; slider[0,6,12]
// Asymmetry
uniform float Asymmetry; slider[-2,1,2]
// Delta 1
uniform float Delta_1; slider[-6,3,6]
// Delta 2
uniform float Delta_2; slider[-2,0,2]
// apply scale+add
uniform int apply_scale_add; slider[0,1,10]
#group default

void mb3d_columnsifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = apply_scale_add == 0;
	float t2 = x * Scale + X_add;
	float t3 = y * Scale + Y_add;
	float t4 = z * Scale + Z_add;
	bool t5 = !m3_signbit(Barrel_or_x2);
	float t6 = abs(abs(t2) - abs(t3) - Asymmetry);
	float t7 = abs(t2) + abs(t3) - Delta_1;
	float t8 = 0.5 * (t6 - t7 - Delta_2);
	bool t9 = t8 >= 0.0;
	int t10 = Iterations_max_1000 - 1;
	bool t11 = t10 <= 0;
	int edx = t10;
	float st0 = t8;
	for (;;) {
		int t21 = edx - 1;
		if (t21 <= 0) break;
		edx = t21;
		st0 = abs(ColDist - abs(ColDist - st0));
	}
	float t12 = !t9 || t11 || (t9 && !t11 && t10 > 999) ? t8 : abs(ColDist - abs(ColDist - st0));
	float t13 = 0.5 * (-t6 - t7 - Delta_2);
	float t14 = t5 ? Barrel_or_x2 - abs(Barrel_or_x2 - t13) : t13;
	float t15 = sqrt(t12 * t12 + t14 * t14) - ColR_Style;
	float t16 = Barrel_or_x2 + ColDist;
	float t17 = (abs(t12) <= abs(t14) ? abs(t14) : abs(t12)) + ColR_Style;
	float t18 = !m3_signbit(ColR_Style) ? (t5 ? t15 : t15 - t4 * t4 * t16) : t5 ? t17 : t17 + t4 * t16;
	float t19 = abs(t4) - Height;
	float t20 = t18 <= t19 ? t19 : t18;
	x = t1 ? x : t2;
	y = t1 ? y : t3;
	z = t1 ? z : t4;
	it.Rout = t1 ? t20 / Scale : t20;
	it.VaryScale = t1 ? it.VaryScale : it.VaryScale * Scale;
}
