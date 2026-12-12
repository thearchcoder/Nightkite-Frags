#donotrun
// _SphereInvC
// M3Formulas/_SphereInvC.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2
//
// Description:
//
// Complete sphere inversion of the vector and the adding constant:
//
// rSqrL = 1 / (Cx*Cx + Cy*Cy + Cz*Cz)
// Cx = Cx * rSqrL
// Cy = Cy * rSqrL
// Cz = Cz * rSqrL
// rSqrL = 1 / (x*x + y*y + z*z)
// x = x * rSqrL
// y = y * rSqrL
// z = z * rSqrL
//
//
// Suggestion:
// Doing it one time as first formula, repeat on the second, will invert the complete coord system.
// Cut off at Z=0 to see the inside.

#group _SphereInvC
#group default

void mb3d_sphereinvc_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = 1.0 / (x * x + (y * y + z * z));
	float t2 = 1.0 / (it.J1 * it.J1 + (it.J2 * it.J2 + it.J3 * it.J3));
	x = x * t1;
	y = y * t1;
	z = z * t1;
	it.J1 = it.J1 * t2;
	it.J2 = it.J2 * t2;
	it.J3 = it.J3 * t2;
}
