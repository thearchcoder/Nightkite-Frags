#donotrun
// RandCubesIFS
// M3Formulas/RandCubesIFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=20, SSE2
// Parameters
//   Double    XVtn (0-1)       default 0.8
//   2doubles  Scale            default 2
//   2doubles  Z add            default 0
//   Double    Y add            default 0
//   Double    X add            default 0
//   Double    YVtn (0-1)       default 0.8
//   Integer   Apply scale+add  default 1
//   Double    ZMaxSz           default 2
//   Integer   RandomizerX      default 127
//   Integer   RandomizerY      default 172
//   Integer   ShapeType 1      default 0
//   Integer   ShapeType 2      default 0
//   Double    ZFlight          default 0
// Constants: double const0 = -6.86656e-06, double const1 = -0.45, double const2 = 1.5e-05, double const3 = -1.37331e-05, double const4 = -1.03e-05, double const5 = -3.1e-06
//
// Simple DIFS formula that (using pseudorandom numbers) generates an uniform
// pattern of cubes on XY plane. Vtn values near to zero may be a little noisy on edges due to
// some simplifications I made.
//
// Two different kinds of shapes can be gnerated at the same time!
// You can choose different shape variations if you change Shape types;
// 0 = Rectangular prisms
// 1 = Cones (or cylinders)
// 2 = Spheres (or cylinders)
// 3 = Pyramids (in this case you can use Vtn > 1 for less sharp solids)
// 4 = Solid arcs
// 5 = Tubey arcs
// 6 = Rounded square prisms
//
// Luca GN 2012
// roundEven(x) rounds to nearest, ties to even (x87 default)
// f32(x) = double(float(x))
// int(x) x87 conversion, 0x80000000 for NaN or out of range
// umulhi(a, b) = high 32 bits of unsigned a * b

#group RandCubesIFS
// XVtn (0-1)
uniform float XVtn_0_1; slider[-2,0.8,2]
// Scale
uniform float Scale; slider[-4,2,4]
// Z add
uniform float Z_add; slider[-2,0,2]
// Y add
uniform float Y_add; slider[-2,0,2]
// X add
uniform float X_add; slider[-2,0,2]
// YVtn (0-1)
uniform float YVtn_0_1; slider[-2,0.8,2]
// Apply scale+add
uniform int Apply_scale_add; slider[0,1,10]
// ZMaxSz
uniform float ZMaxSz; slider[-4,2,4]
// RandomizerX
uniform int RandomizerX; slider[0,127,254]
// RandomizerY
uniform int RandomizerY; slider[0,172,344]
// ShapeType 1
uniform int ShapeType_1; slider[0,0,10]
// ShapeType 2
uniform int ShapeType_2; slider[0,0,10]
// ZFlight
uniform float ZFlight; slider[-2,0,2]
#group default

void mb3d_randcubesifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Apply_scale_add == 0;
	float t2 = x * Scale + X_add;
	float t3 = y * Scale + Y_add;
	float t4 = z * Scale + Z_add;
	int t5 = int(roundEven(t3));
	int t6 = t5 ^ 46657;
	int t7 = int(roundEven(t2));
	int t8 = t7 ^ 40321;
	int t9 = (t6 | 23130) ^ (t8 & 23130);
	int t10 = ~(t6 * t8);
	int t11 = (t9 - RandomizerX) * t9 + t10;
	int t12 = int(uint(t11) >> 8) ^ (t11 << 8);
	int t13 = (t12 & 64) == 0 ? ShapeType_1 : ShapeType_2;
	bool t14 = t13 == 0;
	bool t15 = t13 == 1;
	bool t16 = t13 == 2;
	bool t17 = t13 == 3;
	bool t18 = t13 == 4;
	bool t19 = t13 == 5;
	bool t20 = !t14 && !t15 && !t16 && !t17 && !t18 && !t19;
	bool t21 = t13 == 6;
	float t22 = abs(t2 - float(t7));
	int t23 = t12 & 65535;
	float t24 = -6.86656e-06 * float(t23) * XVtn_0_1;
	float t25 = -0.45 * (1.0 - XVtn_0_1);
	int t26 = (t10 & 23130) ^ (m3_umulhi(t6, t8) | 23130);
	int t27 = (t26 - RandomizerY) * t26 + t10;
	int t28 = int(uint(t27) >> 8) ^ (t27 << 8);
	int t29 = t28 & 65535;
	float t30 = m3_f32(-1.03e-05 * float(t29) * YVtn_0_1);
	float t31 = t24 + t25 - t30;
	float t32 = t22 + t31;
	float t33 = -0.45 * (t32 + abs(t32));
	float t34 = abs(t3 - float(t5));
	float t35 = t34 + m3_f32(t31);
	float t36 = -0.45 * (t35 + abs(t35));
	float t37 = t4 + 6.86656e-06 * float((t12 & 43690) ^ (t28 & 21845)) * ZFlight;
	float t38 = float((int(uint(t23) >> 6) ^ (t29 << 6)) & 65535);
	float t39 = -6.86656e-06 * t38 * ZMaxSz;
	float t40 = abs(t37) + t39;
	float t41 = t40 + m3_f32(t31);
	float t42 = -0.45 * (t41 + abs(t41));
	float t43 = sqrt(t33 * t33 + t36 * t36 + t42 * t42) + t30;
	bool t44 = !t15 && !t16;
	bool t45 = t44 && t17;
	float t46 = t22 - t24 * abs(t37);
	float t47 = -6.86656e-06 * float(t29) * YVtn_0_1;
	float t48 = t34 - t47 * abs(t37);
	bool t49 = t46 < t48;
	bool t50 = t15 || t16 || (t45 && t49);
	bool t51 = t45 && !t49;
	bool t52 = t50 || t51;
	bool t53 = t44 && !t17;
	bool t54 = t53 && t18;
	bool t55 = t52 || t54;
	bool t56 = !t14 && (t55 || (t53 && !t18 && t19));
	bool t57 = t14 || (t20 && !t21);
	float t58 = t22 + t24 + t25;
	float t59 = -0.45 * (1.0 - YVtn_0_1);
	float t60 = t34 + t47 + t59;
	bool t61 = t58 < t60;
	bool t62 = t57 && t61;
	bool t63 = t23 < t29;
	float t64 = t63 ? t22 : t34;
	float t65 = t64 + t24 + t25;
	float t66 = t37 - t39;
	float t67 = -0.45 * (t66 - abs(t66));
	float t68 = t67 * t67;
	float t69 = t63 ? t34 : t22;
	float t70 = t68 + t69 * t69;
	float t71 = sqrt(t70) + t47 + t59;
	float t72 = t56 ? (t52 ? t40 : t54 ? (t65 < t71 ? t71 : t65) : t37) : t40;
	float t73 = t22 * t22 + t34 * t34;
	float t74 = t16 ? sqrt(t73 - t37 * t37 * (-1.37331e-05 * float(t23) * XVtn_0_1)) + t47 + t59 : t48 - 0.45;
	float t75 = t50 ? (t15 ? sqrt(t73) + t24 + t25 + t47 * -abs(t37) : t74) : t51 ? t46 - 0.45 : t37;
	float t76 = t64 * t64;
	float t77 = m3_f32(-1.03e-05 * float(t63 ? t29 : t23) * YVtn_0_1);
	float t78 = sqrt(t70 + t76 + m3_f32(abs(-3.1e-06 * float(t63 ? t23 : t29) * XVtn_0_1)) * (t77 * t77));
	float t79 = t56 ? (t55 ? t75 : t78 + sqrt(sqrt(t68 + t76)) * t77) : t62 ? t60 : t58;
	float t80 = t20 && t21 ? t43 : (t56 || t62 || (t57 && !t61)) && t72 < t79 ? t79 : t72;
	x = t1 ? x : t2;
	y = t1 ? y : t3;
	z = t1 ? z : t4;
	it.Rout = t1 ? t80 / Scale : t80;
	it.VaryScale = t1 ? it.VaryScale : it.VaryScale * Scale;
	it.Dfree1 = 1.5e-05 * t38;
}
