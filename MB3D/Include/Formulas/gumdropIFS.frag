#donotrun
// gumdropIFS
// M3Formulas/gumdropIFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=20, SSE2
// Parameters
//   Double         Gum              default 4.25
//   2doubles       Scale            default 2
//   2doubles       Z add            default 0
//   Double         Y add            default 0
//   Double         X add            default 0
//   Double         Drop             default 5
//   Integer        Apply scale+add  default 1
//   3singleangles  TorusRotate      default 0
// Constants: double const0 = 5
//
// Gumdrop torus, a simple but fancy isosurface.
// As usual uncheck "Vary DEstop" for a more homogen object appearance.
//
// a = x^2; b = y^2; c = z^2;
// i = 4; j = 17; k = 20;
// DE = i ( a a + (b + c) ^ 2 ) + j a ( b + c ) + j - k ( a + b + c )
// // I used a "stabilized" version of this expression good for many values of i,j,k
//
// Luca GN 2012

#group gumdropIFS
// Gum
uniform float Gum; slider[-8.5,4.25,8.5]
// Scale
uniform float Scale; slider[-4,2,4]
// Z add
uniform float Z_add; slider[-2,0,2]
// Y add
uniform float Y_add; slider[-2,0,2]
// X add
uniform float X_add; slider[-2,0,2]
// Drop
uniform float Drop; slider[-10,5,10]
// Apply scale+add
uniform int Apply_scale_add; slider[0,1,10]
// TorusRotate X
uniform float TorusRotate_X; slider[-180,0,180]
// TorusRotate Y
uniform float TorusRotate_Y; slider[-180,0,180]
// TorusRotate Z
uniform float TorusRotate_Z; slider[-180,0,180]
#group default

mat3 mb3d_gumdropifs_m0;

void mb3d_gumdropifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Apply_scale_add == 0;
	float t2 = x * Scale + X_add;
	float t3 = y * Scale + Y_add;
	float t4 = z * Scale + Z_add;
	float t5 = t2 * mb3d_gumdropifs_m0[2][0] + t3 * mb3d_gumdropifs_m0[2][1] + t4 * mb3d_gumdropifs_m0[2][2];
	float t6 = t2 * mb3d_gumdropifs_m0[1][0] + t3 * mb3d_gumdropifs_m0[1][1] + t4 * mb3d_gumdropifs_m0[1][2];
	float t7 = t5 * t5 + t6 * t6;
	float t8 = t2 * mb3d_gumdropifs_m0[0][0] + t3 * mb3d_gumdropifs_m0[0][1] + t4 * mb3d_gumdropifs_m0[0][2];
	float t9 = t8 * t8;
	float t10 = 1.0 / (abs(Gum) + abs(Drop) + 1.0);
	float t11 = sqrt(sqrt((t7 * t7 + t9 * t9 + (t7 * t9 * abs(Gum) + abs(Gum))) * t10));
	float t12 = 5.0 * (t11 - sqrt(sqrt((t7 + t9) * abs(Drop) * t10)));
	x = t1 ? x : t2;
	y = t1 ? y : t3;
	z = t1 ? z : t4;
	it.Rout = t1 ? t12 / Scale : t12;
	it.VaryScale = t1 ? it.VaryScale : it.VaryScale * Scale;
}

void mb3d_gumdropifs_prepare() {
	mb3d_gumdropifs_m0 = m3_rot3(TorusRotate_X, TorusRotate_Y, TorusRotate_Z);
}
