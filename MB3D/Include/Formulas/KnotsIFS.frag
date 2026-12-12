#donotrun
// KnotsIFS
// M3Formulas/KnotsIFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=20, SSE2
// Parameters
//   Double    Radius 1          default 2
//   2doubles  Scale             default 2
//   2doubles  Z add             default 0
//   Double    Y add             default 0
//   Double    X add             default 0
//   Double    Radius 2          default 0.4
//   Integer   Apply scale+add   default 0
//   Integer   PolyFold Order    default 2
//   Integer   Mobius torsion 1  default 1
//   Integer   Mobius torsion 2  default 1
//   Double    Radius 3          default -0.5
// Constants: double const0 = 0.159154943, double const1 = -6.283185307, double const2 = 1.57079632675
//
// Tool for plotting customized torus knots.
// The main controls are "PolyFold Order" and "Mobius".
// Mobius controls the curliness of the node (add 1 to get a more 'complicated' knot :D )
// At Y=0 section, the node will show a number of 'circles' controlled by PFOrder.
// So this will change the style of the knot in another way.
// To get a 'normal' knot made of n sub-toruses, I reccomend you to set mobius = 1 + 1/PFOrder.
// Other knots can be obtained setting
//
// Mobius = (a + b/PFOrder) // a and b arbitrary integers
//
// If you will not respect this rule, the result will be discontinue.
// Use a negative Mobius to get left-handed knots.
//
// For example; PolyOrder = 8 -> Mobius = 1 + 1/8 = 1.125 (Normal r-handed knot)
// Another possible knot of order 8; Mobius = 1 + 3/8 = 1.375
//
// The radiuses do not change the type of the knot, only its look.
//
// Luca GN 2012
// roundEven(x) rounds to nearest, ties to even (x87 default)

#group KnotsIFS
// Radius 1
uniform float Radius_1; slider[-4,2,4]
// Scale
uniform float Scale; slider[-4,2,4]
// Z add
uniform float Z_add; slider[-2,0,2]
// Y add
uniform float Y_add; slider[-2,0,2]
// X add
uniform float X_add; slider[-2,0,2]
// Radius 2
uniform float Radius_2; slider[-2,0.4,2]
// Apply scale+add
uniform int Apply_scale_add; slider[0,0,10]
// PolyFold Order
uniform int PolyFold_Order; slider[0,2,10]
// Mobius torsion 1
uniform int Mobius_torsion_1; slider[0,1,10]
// Mobius torsion 2
uniform int Mobius_torsion_2; slider[0,1,10]
// Radius 3
uniform float Radius_3; slider[-2,-0.5,2]
#group default

void mb3d_knotsifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Apply_scale_add == 0;
	float t2 = x * Scale + X_add;
	float t3 = y * Scale + Y_add;
	float t4 = z * Scale + Z_add;
	float t5 = sqrt(t2 * t2 + t3 * t3) - Radius_1;
	float t6 = atan(t2, t3) * (float(Mobius_torsion_1) + float(Mobius_torsion_2) / float(PolyFold_Order));
	float t7 = cos(t6);
	float t8 = sin(t6);
	float t9 = t5 * t7 + t4 * t8;
	float t10 = t5 * t8 - t4 * t7;
	float t11 = -6.283185307 * (roundEven(0.159154943 * (1.57079632675 - atan(t9, t10)) * float(PolyFold_Order)) / float(PolyFold_Order));
	float t12 = cos(t11);
	float t13 = sin(t11);
	float t14 = t9 * t12 - t10 * t13 + Radius_3;
	float t15 = t9 * t13 + t10 * t12;
	float t16 = sqrt(t14 * t14 + t15 * t15) - Radius_2;
	x = t1 ? x : t2;
	y = t1 ? y : t3;
	z = t1 ? z : t4;
	it.Rout = t1 ? t16 / Scale : t16;
	it.VaryScale = t1 ? it.VaryScale : it.VaryScale * Scale;
}
