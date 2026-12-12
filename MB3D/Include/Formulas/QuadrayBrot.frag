#donotrun
// QuadrayBrot
// M3Formulas/QuadrayBrot.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=4, DESCALE=1, SIPOWER=2
//
// Description:
//
// This formula uses quadray numbers in 4D.
//
// Formula:
// ctx = fabs(Cx+ Cy+ Cz);
// cty = fabs(-Cx -Cy + Cz);
// ctz = fabs(-Cx + Cy-Cz);
// ctw = fabs(Cx-Cy -Cz);
// wz=2*w*z;
// xy=2*x*y;
// x'=x*x-y*y+wz+ctx;
// y'=y*y-x*x+wz+cty;
// z'=z*z-w*w+xy+ctz;
// w'=w*w-z*z+xy+ctw;
//
// Invented and kindly shared by Aexion, the author of Incendia, 2011.
// Implementation Luca GN.

#group QuadrayBrot
#group default

void mb3d_quadraybrot_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float xx = x * x;
	float yy = y * y;
	float t1 = w * z;
	float t2 = t1 + t1;
	float zz = z * z;
	float ww = w * w;
	float t3 = x * y;
	float t4 = t3 + t3;
	x = abs(it.J1 + it.J2 + it.J3) + xx - yy + t2;
	y = abs(-it.J1 - it.J2 + it.J3) + yy - xx + t2;
	z = abs(it.J2 - it.J1 - it.J3) + zz - ww + t4;
	w = abs(it.J1 - it.J2 - it.J3) - zz + ww + t4;
}
