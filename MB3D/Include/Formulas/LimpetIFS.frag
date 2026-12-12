#donotrun
// LimpetIFS
// M3Formulas/LimpetIFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=20, SSE2
// Parameters
//   Double         R1               default 1.2
//   2doubles       Scale            default 2
//   2doubles       Z add            default 0
//   Double         Y add            default 0
//   Double         X add            default 0
//   Double         R2               default 1
//   Integer        Apply scale+add  default 1
//   Double         Rmul             default -1.6
//   3singleangles  LimpetRot        default 0
//
// Limpet torus. An "ufoid"...
//
// Note! This surface is cutted off with a big cylinder, so for some critical parameters
// you won't see it entirely (and in some cases it's impossible to see it "entirely" ...
// because it degenerates in a sort of gaussian bell).
//
// Equation;
//   // Self found by attempts, it seems really identical to the original
//   // sqrt4(k) = sqrt(sqrt(k))
//   R = sqrt(x*x+y*y)
//   DE = sqrt4(sqr(R1 + z*R + Rmul*R) + z*z) - R2
//   DE = min (DE, cyl(x,y,z, 3 * R2) )
//
// Luca GN 2012

#group LimpetIFS
// R1
uniform float R1; slider[-2.4,1.2,2.4]
// Scale
uniform float Scale; slider[-4,2,4]
// Z add
uniform float Z_add; slider[-2,0,2]
// Y add
uniform float Y_add; slider[-2,0,2]
// X add
uniform float X_add; slider[-2,0,2]
// R2
uniform float R2; slider[-2,1,2]
// Apply scale+add
uniform int Apply_scale_add; slider[0,1,10]
// Rmul
uniform float Rmul; slider[-3.2,-1.6,3.2]
// LimpetRot X
uniform float LimpetRot_X; slider[-180,0,180]
// LimpetRot Y
uniform float LimpetRot_Y; slider[-180,0,180]
// LimpetRot Z
uniform float LimpetRot_Z; slider[-180,0,180]
#group default

mat3 mb3d_limpetifs_m0;

void mb3d_limpetifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Apply_scale_add == 0;
	float t2 = x * Scale + X_add;
	float t3 = y * Scale + Y_add;
	float t4 = z * Scale + Z_add;
	float t5 = t2 * mb3d_limpetifs_m0[0][0] + t3 * mb3d_limpetifs_m0[0][1] + t4 * mb3d_limpetifs_m0[0][2];
	float t6 = t2 * mb3d_limpetifs_m0[1][0] + t3 * mb3d_limpetifs_m0[1][1] + t4 * mb3d_limpetifs_m0[1][2];
	float t7 = sqrt(t5 * t5 + t6 * t6);
	float t8 = t2 * mb3d_limpetifs_m0[2][0] + t3 * mb3d_limpetifs_m0[2][1] + t4 * mb3d_limpetifs_m0[2][2];
	float t9 = R1 + t7 * t8 + t7 * Rmul;
	float t10 = sqrt(sqrt(t9 * t9 + t8 * t8)) - R2;
	float t11 = t7 - R2 - R2 - R2;
	float t12 = t10 <= t11 ? t11 : t10;
	float t13 = abs(t8) - R2 - R2 - R2;
	float t14 = t12 <= t13 ? t13 : t12;
	x = t1 ? x : t2;
	y = t1 ? y : t3;
	z = t1 ? z : t4;
	it.Rout = t1 ? t14 / Scale : t14;
	it.VaryScale = t1 ? it.VaryScale : it.VaryScale * Scale;
}

void mb3d_limpetifs_prepare() {
	mb3d_limpetifs_m0 = m3_rot3(LimpetRot_X, LimpetRot_Y, LimpetRot_Z);
}
