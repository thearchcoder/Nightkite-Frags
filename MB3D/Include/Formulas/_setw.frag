#donotrun
// _setw
// M3Formulas/_setw.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=5, DEOPTION=4
// Parameters
//   Integer  Power mode  default 0
//   Double   Power       default 2
//   Double   X mul       default 1
//   Double   Y mul       default 0
//   Double   Z mul       default 0
//
// Description:
// Normally, w and cw are zero, so you see 4D effect indirectly.
// This option sets those vars as a linear (or non linear) combination of x,y,z!
// It's better use this together with Mandel bicomplex.
// Will effectively work with any 4D formula, showing many new shapes/effects!
//
// Shows similar effects as Fractint-Ultrafractal quats but in real 3D. :)
// Sets w and Cw variables as follows:
//
// in mode 0: (std average)
// w := (xm*x+ym*y+zm*z)/(xm+ym+zm)
// Cw := w
//
// else (arbitrary pow average)
// using absolute values of x,y,z (avoids troubles with powers):
// w := ((xm*(x^p)+ym*(y^p)+zm*(z^p))/(xm+ym+zm))^(1/p)
// Cw := w
//
// Use this mode with two non-zero multipliers, many cool effects will be generated!
// Actually, also power 1 gives a very nice effect, due to the abs function!
//
// BE SURE TO USE AS A PRETRANSFORM and USE NEGATIVE VALUES AT YOUR RISK!
//
// Implemented by Luca G.N. 2011
// mod_trunc(a, b) = C fmod(a, b) = a - b * trunc(a / b), sign of a

#group _setw
// Power mode
uniform int Power_mode; slider[0,0,10]
// Power
uniform float Power; slider[-4,2,4]
// X mul
uniform float X_mul; slider[-2,1,2]
// Y mul
uniform float Y_mul; slider[-2,0,2]
// Z mul
uniform float Z_mul; slider[-2,0,2]
#group default

void mb3d_setw_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = X_mul + Y_mul + Z_mul;
	float t2 = Power * log2(abs(z));
	float t3 = Power * log2(abs(y));
	float t4 = Power * log2(abs(x));
	float t5 = ((exp2(m3_mod_trunc(t3, 1.0)) - 1.0) + 1.0) * exp2(trunc(t3)) * Y_mul + ((exp2(m3_mod_trunc(t4, 1.0)) - 1.0) + 1.0) * exp2(trunc(t4)) * X_mul;
	float t6 = Power * log2((((exp2(m3_mod_trunc(t2, 1.0)) - 1.0) + 1.0) * exp2(trunc(t2)) * Z_mul + t5) / t1);
	float t7 = Power_mode == 0 ? (x * X_mul + (y * Y_mul + z * Z_mul)) / t1 : ((exp2(m3_mod_trunc(t6, 1.0)) - 1.0) + 1.0) * exp2(trunc(t6));
	it.J4 = t7;
	w = t7;
}
