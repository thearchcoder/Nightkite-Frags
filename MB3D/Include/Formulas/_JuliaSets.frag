#donotrun
// _JuliaSets
// M3Formulas/_JuliaSets.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Double  Separation    default 4
//   Double  Julia factor  default 0.2
//
// A pretransform to show juliasets from formulas.
//
// rs = 1 / Separation
// Cx = Round(px * rs)
// Cy = Round(py * rs)
// Cz = Round(pz * rs)
// x = (px * rs - Cx) * Separation
// y = (py * rs - Cy) * Separation
// z = (pz * rs - Cz) * Separation
// Cx = Cx * Julia_factor
// Cy = Cy * Julia_factor
// Cz = Cz * Julia_factor
// roundEven(x) rounds to nearest, ties to even (x87 default)

#group _JuliaSets
// Separation
uniform float Separation; slider[-8,4,8]
// Julia factor
uniform float Julia_factor; slider[-2,0.2,2]
#group default

void mb3d_juliasets_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = 1.0 / Separation;
	float t2 = it.C1 * t1;
	float t3 = roundEven(t2);
	float t4 = it.C2 * t1;
	float t5 = roundEven(t4);
	float t6 = t1 * it.C3;
	float t7 = roundEven(t6);
	x = (t2 - t3) * Separation;
	y = (t4 - t5) * Separation;
	z = Separation * (t6 - t7);
	it.J1 = t3 * Julia_factor;
	it.J2 = t5 * Julia_factor;
	it.J3 = t7 * Julia_factor;
}
