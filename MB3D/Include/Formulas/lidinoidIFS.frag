#donotrun
// lidinoidIFS
// M3Formulas/lidinoidIFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=20, SSE2
// Parameters
//   Double         Size               default 6
//   2doubles       Scale              default 6
//   2doubles       Z add              default 0
//   Double         Y add              default 0
//   Double         X add              default 0
//   Double         Density            default 2
//   Integer        Apply scale+add    default 0
//   3singleangles  LNRot              default 0
//   Double         TrapColor Density  default 1
// Constants: double const0 = 0.5, double const1 = 0.15
//
// Here density affects the surface shape too, so it's better use
// a combination of size and scale to get a more complicated look.
//
// Variation of the gyroid minimal surface. Longer formula.
// Found here;
// https://secure.msri.org/about/sgp/jim/papers/morphbysymmetry/lidinoid/index.html
//
// Enable "Orbit trap" mode to see a marble coloring.
//
// Equation;
//       0.5 ((sin 2z cos x sin y + sin 2x cos y sin z + sin 2y cos z sin x) -
//       (cos 2x sin 2y + cos 2y sin 2z + cos 2z sin 2x)) = - 0.15
//
// (Intersected with a cube... it's infinite)
//
// Luca GN 2012

#group lidinoidIFS
// Size
uniform float Size; slider[-12,6,12]
// Scale
uniform float Scale; slider[-12,6,12]
// Z add
uniform float Z_add; slider[-2,0,2]
// Y add
uniform float Y_add; slider[-2,0,2]
// X add
uniform float X_add; slider[-2,0,2]
// Density
uniform float Density; slider[-4,2,4]
// Apply scale+add
uniform int Apply_scale_add; slider[0,0,10]
// LNRot X
uniform float LNRot_X; slider[-180,0,180]
// LNRot Y
uniform float LNRot_Y; slider[-180,0,180]
// LNRot Z
uniform float LNRot_Z; slider[-180,0,180]
// TrapColor Density
uniform float TrapColor_Density; slider[-2,1,2]
#group default

mat3 mb3d_lidinoidifs_m0;

void mb3d_lidinoidifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Apply_scale_add == 0;
	float t2 = x * Scale + X_add;
	float t3 = y * Scale + Y_add;
	float t4 = z * Scale + Z_add;
	float t5 = t2 * mb3d_lidinoidifs_m0[2][0] + t3 * mb3d_lidinoidifs_m0[2][1] + t4 * mb3d_lidinoidifs_m0[2][2];
	float t6 = t2 * mb3d_lidinoidifs_m0[1][0] + t3 * mb3d_lidinoidifs_m0[1][1] + t4 * mb3d_lidinoidifs_m0[1][2];
	float t7 = t6 * Density;
	float t8 = sin(t5) * (cos(t6) * sin(t7));
	float t9 = t2 * mb3d_lidinoidifs_m0[0][0] + t3 * mb3d_lidinoidifs_m0[0][1] + t4 * mb3d_lidinoidifs_m0[0][2];
	float t10 = t5 * Density;
	float t11 = cos(t5) * (sin(t9) * sin(t10));
	float t12 = t9 * Density;
	float t13 = sin(t6) * (cos(t9) * sin(t12));
	float t14 = cos(t12);
	float t15 = cos(t7);
	float t16 = cos(t10);
	float t17 = 0.5 * (t8 + (t11 + t13) - (t14 * t15 + (t15 * t16 + t16 * t14))) + 0.15;
	float t18 = abs(t5) <= abs(t6) ? abs(t6) : abs(t5);
	float t19 = (t18 <= abs(t9) ? abs(t9) : t18) - Size;
	float t20 = (t17 <= t19 ? t19 : t17) / Density;
	x = t1 ? x : t2;
	y = t1 ? y : t3;
	z = t1 ? z : t4;
	it.Rout = t1 ? t20 / Scale : t20;
	it.VaryScale = t1 ? it.VaryScale : it.VaryScale * Scale;
	it.Dfree1 = abs((t13 - t11 - t8) * TrapColor_Density);
}

void mb3d_lidinoidifs_prepare() {
	mb3d_lidinoidifs_m0 = m3_rot3(LNRot_X, LNRot_Y, LNRot_Z);
}
