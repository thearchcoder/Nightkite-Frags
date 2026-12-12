#donotrun
// JIT_EM_FLDmset_Naridar
// EM_JIT_M3Formulas/JIT_EM_FLDmset_Naridar.m3f from github.com/thargor6/mb3d
// Status: translated from Pascal, matches bit for bit on 1800 random inputs, 8 of 8 branches hit
// Converted to single precision for Fragmentarium
//
// Translated from the Pascal source
// Options: DESCALE=0.35, SIPOW=2, VERSION=9
// Parameters
//   Double  FoldW  default 1
//   Double  FoldX  default 1
//   Double  FoldY  default 1
//   Double  FoldZ  default 0
//   Double  Scale  default 1
//
// 4D
// Formula version 1.2
//
// Generates FLD  mandelbrot set
// During iterations compares and choses largest of:
// Hyper tricorn - hypercomplex number tricorn,
// Power 2 quaternion.
//
// Weird formula. Without folds and scaling it generates 3D thing made of burning ship and tricorn.
//
//  * * *
// By Edgar Malinovsky

#group JIT_EM_FLDmset_Naridar
// FoldW
uniform float FoldW; slider[-2,1,2]
// FoldX
uniform float FoldX; slider[-2,1,2]
// FoldY
uniform float FoldY; slider[-2,1,2]
// FoldZ
uniform float FoldZ; slider[-2,0,2]
// Scale
uniform float Scale; slider[-2,1,2]
#group default

void mb3d_jit_em_fldmset_naridar_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float x1, y1, z1, w1, x2, y2, z2, w2, contrscale;
	x = x + abs(x - FoldX) - abs(x + FoldX);
	y = y + abs(y - FoldY) - abs(y + FoldY);
	z = z + abs(z - FoldZ) - abs(z + FoldZ);
	w = w + abs(w - FoldW) - abs(w + FoldW);
	x1 = x * Scale;
	y1 = y * Scale;
	z1 = z * Scale;
	w1 = w * Scale;
	x2 = x1 * x1 - y1 * y1 - z1 * z1 + w1 * w1;
	y2 = 2.0 * z1 * w1 - 2.0 * x1 * y1;
	z2 = 2.0 * x1 * z1 - 2.0 * y1 * w1;
	w2 = 2.0 * x1 * w1 + 2.0 * y1 * z1;
	x = x1 * x1 - y1 * y1 - z1 * z1 - w1 * w1;
	y = 2.0 * x1 * y1;
	z = 2.0 * x1 * z1;
	w = 2.0 * w1 * x1;
	if (x2 > x) {
		x = x2;
	}
	if (y2 > y) {
		y = y2;
	}
	if (z2 > z) {
		z = z2;
	}
	if (w2 > w) {
		w = w2;
	}
	contrscale = 1.0 / Scale;
	x = x + contrscale * it.J1;
	y = y + contrscale * it.J2;
	z = z + contrscale * it.J3;
}
