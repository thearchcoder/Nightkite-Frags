#donotrun
// _SphereInvC4d
// M3Formulas/_SphereInvC4d.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: DEOPTION=4, VERSION=5
//
// Description:
//
// Complete sphere inversion of the vector and the adding constant:
//
// rSqrL = 1 / (Cx*Cx + Cy*Cy + Cz*Cz + Cw*Cw)
// Cx = Cx * rSqrL
// Cy = Cy * rSqrL
// Cz = Cz * rSqrL
// Cw = Cw * rSqrL
// rSqrL = 1 / (x*x + y*y + z*z + w*w)
// x = x * rSqrL
// y = y * rSqrL
// z = z * rSqrL
// w = w * rSqrL
//
//
// Performing it only once as first formula inverses the whole coordinate system.
// You might have to cut off to see the inside then.

#group _SphereInvC4d
#group default

void mb3d_sphereinvc4d_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = 1.0 / (it.J1 * it.J1 + (it.J2 * it.J2 + (it.J3 * it.J3 + it.J4 * it.J4)));
	float t2 = 1.0 / (x * x + (y * y + (z * z + w * w)));
	it.J4 = it.J4 * t1;
	x = x * t2;
	y = y * t2;
	z = z * t2;
	w = w * t2;
	it.J1 = it.J1 * t1;
	it.J2 = it.J2 * t1;
	it.J3 = it.J3 * t1;
}
