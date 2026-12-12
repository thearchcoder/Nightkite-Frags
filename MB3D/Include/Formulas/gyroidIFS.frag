#donotrun
// gyroidIFS
// M3Formulas/gyroidIFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=20, SSE2
// Parameters
//   Double         Size               default 1.5
//   2doubles       Scale              default 2
//   2doubles       Z add              default 0
//   Double         Y add              default 0
//   Double         X add              default 0
//   Double         Density            default 6.28
//   Integer        Apply scale+add    default 1
//   3singleangles  GyRot              default 0
//   Double         TrapColor Density  default 1
//
// Approximation of the gyroid minimal surface.
// Enable "Orbit trap" mode to see a marble coloring.
//
// Equation;
//       cos x sin y + cos y sin z + cos z sin x =0
//
// (Intersected with a cube... it's infinite)
//
// Luca GN 2012

#group gyroidIFS
// Size
uniform float Size; slider[-3,1.5,3]
// Scale
uniform float Scale; slider[-4,2,4]
// Z add
uniform float Z_add; slider[-2,0,2]
// Y add
uniform float Y_add; slider[-2,0,2]
// X add
uniform float X_add; slider[-2,0,2]
// Density
uniform float Density; slider[-12.56,6.28,12.56]
// Apply scale+add
uniform int Apply_scale_add; slider[0,1,10]
// GyRot X
uniform float GyRot_X; slider[-180,0,180]
// GyRot Y
uniform float GyRot_Y; slider[-180,0,180]
// GyRot Z
uniform float GyRot_Z; slider[-180,0,180]
// TrapColor Density
uniform float TrapColor_Density; slider[-2,1,2]
#group default

mat3 mb3d_gyroidifs_m0;

void mb3d_gyroidifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Apply_scale_add == 0;
	float t2 = x * Scale + X_add;
	float t3 = y * Scale + Y_add;
	float t4 = z * Scale + Z_add;
	float t5 = t2 * mb3d_gyroidifs_m0[2][0] + t3 * mb3d_gyroidifs_m0[2][1] + t4 * mb3d_gyroidifs_m0[2][2];
	float t6 = t5 * Density;
	float t7 = t2 * mb3d_gyroidifs_m0[1][0] + t3 * mb3d_gyroidifs_m0[1][1] + t4 * mb3d_gyroidifs_m0[1][2];
	float t8 = t7 * Density;
	float t9 = sin(t6) * cos(t8);
	float t10 = t2 * mb3d_gyroidifs_m0[0][0] + t3 * mb3d_gyroidifs_m0[0][1] + t4 * mb3d_gyroidifs_m0[0][2];
	float t11 = t10 * Density;
	float t12 = cos(t6) * sin(t11);
	float t13 = sin(t8) * cos(t11);
	float t14 = t9 + (t12 + t13);
	float t15 = abs(t5) <= abs(t7) ? abs(t7) : abs(t5);
	float t16 = (t15 <= abs(t10) ? abs(t10) : t15) - Size;
	float t17 = (t14 <= t16 ? t16 : t14) / Density;
	x = t1 ? x : t2;
	y = t1 ? y : t3;
	z = t1 ? z : t4;
	it.Rout = t1 ? t17 / Scale : t17;
	it.VaryScale = t1 ? it.VaryScale : it.VaryScale * Scale;
	it.Dfree1 = abs((t13 - t12 - t9) * TrapColor_Density);
}

void mb3d_gyroidifs_prepare() {
	mb3d_gyroidifs_m0 = m3_rot3(GyRot_X, GyRot_Y, GyRot_Z);
}
