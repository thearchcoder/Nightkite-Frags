#donotrun
// _recFold
// M3Formulas/_recFold.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Double   FoldX                   default 1
//   Double   Asymm                   default -3
//   Double   P                       default 10
//   Double   Q                       default 1
//   Integer  #Iterations (max 1000)  default 4
// Constants: double const0 = 0.5, double const1 = 0.7071067811865476
// Has a loop
//
// Description:
//
// As the name states, this creates many copies of your fractal, arranged in a rectangle shape. Screws up coords a bit, too.

#group _recFold
// FoldX
uniform float FoldX; slider[-2,1,2]
// Asymm
uniform float Asymm; slider[-6,-3,6]
// P
uniform float P_; slider[-20,10,20]
// Q
uniform float Q; slider[-2,1,2]
// #Iterations (max 1000)
uniform int Iterations_max_1000; slider[0,4,10]
#group default

void mb3d_recfold_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = abs(abs(z) - abs(x) - Asymm);
	float t2 = abs(z) + abs(x) - P_;
	float t3 = 0.5 * (t1 - t2 - Q);
	bool t4 = t3 >= 0.0;
	int t5 = Iterations_max_1000 - 1;
	bool t6 = t5 <= 0;
	int eax = t5;
	float st0 = t3;
	for (;;) {
		int t7 = eax - 1;
		if (t7 <= 0) break;
		eax = t7;
		st0 = abs(FoldX - abs(FoldX - st0));
	}
	x = !t4 || t6 || (t4 && !t6 && t5 > 999) ? t3 : abs(FoldX - abs(FoldX - st0));
	z = 0.5 * (-t1 - t2 - Q);
}
