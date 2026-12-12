#donotrun
// borgIFS
// M3Formulas/borgIFS.m3f from github.com/thargor6/mb3d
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
//   3singleangles  BoRot              default 0
//   Double         TrapColor Density  default 1
//
// The Borg Cube, a cool variant of the gyroid.
// Enable "Orbit trap" mode to see a marble coloring.
//
// Equation;
//       sin xy + sin yz + sin zx =0
//
// (Intersected with a cube... it's infinite)
//
// Luca GN 2012

#group borgIFS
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
// BoRot X
uniform float BoRot_X; slider[-180,0,180]
// BoRot Y
uniform float BoRot_Y; slider[-180,0,180]
// BoRot Z
uniform float BoRot_Z; slider[-180,0,180]
// TrapColor Density
uniform float TrapColor_Density; slider[-2,1,2]
#group default

mat3 mb3d_borgifs_m0;

void mb3d_borgifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Apply_scale_add == 0;
	float t2 = x * Scale + X_add;
	float t3 = y * Scale + Y_add;
	float t4 = z * Scale + Z_add;
	float t5 = t2 * mb3d_borgifs_m0[0][0] + t3 * mb3d_borgifs_m0[0][1] + t4 * mb3d_borgifs_m0[0][2];
	float t6 = t2 * mb3d_borgifs_m0[1][0] + t3 * mb3d_borgifs_m0[1][1] + t4 * mb3d_borgifs_m0[1][2];
	float t7 = sin(t5 * t6 * Density);
	float t8 = t2 * mb3d_borgifs_m0[2][0] + t3 * mb3d_borgifs_m0[2][1] + t4 * mb3d_borgifs_m0[2][2];
	float t9 = sin(t8 * t6 * Density);
	float t10 = sin(t8 * t5 * Density);
	float t11 = t7 + (t9 + t10);
	float t12 = abs(t8) <= abs(t6) ? abs(t6) : abs(t8);
	float t13 = (t12 <= abs(t5) ? abs(t5) : t12) - Size;
	float t14 = (t11 <= t13 ? t13 : t11) / Density;
	x = t1 ? x : t2;
	y = t1 ? y : t3;
	z = t1 ? z : t4;
	it.Rout = t1 ? t14 / Scale : t14;
	it.VaryScale = t1 ? it.VaryScale : it.VaryScale * Scale;
	it.Dfree1 = abs((t10 - t9 - t7) * TrapColor_Density);
}

void mb3d_borgifs_prepare() {
	mb3d_borgifs_m0 = m3_rot3(BoRot_X, BoRot_Y, BoRot_Z);
}
