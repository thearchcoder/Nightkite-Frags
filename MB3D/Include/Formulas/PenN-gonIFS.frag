#donotrun
// PenN-gonIFS
// M3Formulas/PenN-gonIFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=20, SSE2
// Parameters
//   Double    Radius 1         default 1.18
//   2doubles  Scale            default 2
//   2doubles  Z add            default 0
//   Double    Y add            default 0
//   Double    X add            default 2
//   Double    Radius 2         default 0.3
//   Integer   Apply scale+add  default 1
//   Integer   Poly Order       default 3
//   Integer   Mobius           default 3
//   Double    Atan add         default 1.18
// Constants: double const0 = 0.159154943, double const1 = 6.283185307, double const2 = 1.57079632675, double const3 = 0.25, double const4 = 5
//
// Variation of the torus.
// This can generate shapes that rensemble the famous "Penrose triangle". Set mobius=0 to disable the mobius effect.
//
// Luca GN 2012
// roundEven(x) rounds to nearest, ties to even (x87 default)

#group PenN-gonIFS
// Radius 1
uniform float Radius_1; slider[-2.36,1.18,2.36]
// Scale
uniform float Scale; slider[-4,2,4]
// Z add
uniform float Z_add; slider[-2,0,2]
// Y add
uniform float Y_add; slider[-2,0,2]
// X add
uniform float X_add; slider[-4,2,4]
// Radius 2
uniform float Radius_2; slider[-2,0.3,2]
// Apply scale+add
uniform int Apply_scale_add; slider[0,1,10]
// Poly Order
uniform int Poly_Order; slider[0,3,10]
// Mobius
uniform int Mobius; slider[0,3,10]
// Atan add
uniform float Atan_add; slider[-2.36,1.18,2.36]
#group default

void mb3d_penn_gonifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Apply_scale_add == 0;
	float t2 = x * Scale + X_add;
	float t3 = y * Scale + Y_add;
	float t4 = z * Scale + Z_add;
	float t5 = atan(t2, t3);
	float t6 = 6.283185307 * (roundEven(0.159154943 * (1.57079632675 - t5) * float(Poly_Order)) / float(Poly_Order));
	float t7 = abs(t2 * cos(t6) + t3 * sin(t6)) - Radius_1;
	float t8 = 0.25 * t5 * float(Mobius) + Atan_add;
	float t9 = sin(t8);
	float t10 = cos(t8);
	float t11 = abs(t7 * t9 - t4 * t10);
	float t12 = abs(t7 * t10 + t4 * t9);
	float t13 = (t11 <= t12 ? t12 : t11) - Radius_2;
	x = t1 ? x : t2;
	y = t1 ? y : t3;
	z = t1 ? z : t4;
	it.Rout = t1 ? t13 / Scale : t13;
	it.VaryScale = t1 ? it.VaryScale : it.VaryScale * Scale;
}
