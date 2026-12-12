#donotrun
// _TranslateRnd
// M3Formulas/_TranslateRnd.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Double   X Vtn Range   default 1
//   Double   Y Vtn Range   default 1
//   Double   Z Vtn Range   default 1
//   Integer  X Rand. Seed  default -84371888
//   Integer  Y Rand. Seed  default -84375168
//   Integer  Z Rand. Seed  default -84321698
// Constants: double const0 = 0.5, double const1 = 6.1e-05
//
// This special transform generates a pseudorandom vector that depends on the iteration count,
// and a random seed that you can choose for each axis.
// Its components can be in the interval; (-r/2 ... +r/2) where r is the range.
// Then it adds the "randomized vector" to x,y,z.
// The fractals that you will get will not be exactly self similar, that is fun!
// Try to use this with Menger to see a fractal that changes when you zoom...
//
// Luca GN 2012

#group _TranslateRnd
// X Vtn Range
uniform float X_Vtn_Range; slider[-2,1,2]
// Y Vtn Range
uniform float Y_Vtn_Range; slider[-2,1,2]
// Z Vtn Range
uniform float Z_Vtn_Range; slider[-2,1,2]
// X Rand. Seed
uniform int X_Rand_Seed; slider[-168743776,-84371888,10]
// Y Rand. Seed
uniform int Y_Rand_Seed; slider[-168750336,-84375168,10]
// Z Rand. Seed
uniform int Z_Rand_Seed; slider[-168643396,-84321698,10]
#group default

void mb3d_translaternd_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	int t1 = it.bFirstIt + 1;
	int t2 = (t1 & 0xFFFF0000) | (((t1 & 65535) - 15623) & 65535);
	int t3 = (t2 * t2) & 65535;
	x = x + X_Vtn_Range * (6.1e-05 * float(((X_Rand_Seed & 0xFFFF0000) | (((X_Rand_Seed & 65535) * t3) & 65535)) & 16383) - 0.5);
	y = y + Y_Vtn_Range * (6.1e-05 * float(((Y_Rand_Seed & 0xFFFF0000) | (((Y_Rand_Seed & 65535) * t3) & 65535)) & 16383) - 0.5);
	z = z + Z_Vtn_Range * (6.1e-05 * float(((Z_Rand_Seed & 0xFFFF0000) | (((Z_Rand_Seed & 65535) * t3) & 65535)) & 16383) - 0.5);
	it.bFirstIt = t1;
}
