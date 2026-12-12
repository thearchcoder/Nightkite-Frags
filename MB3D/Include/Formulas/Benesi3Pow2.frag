#donotrun
// Benesi3Pow2
// M3Formulas/Benesi3Pow2.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DESCALE=1, SIPOWER=2
//
// Description:
//
// A formula made by Benesi @fractalforums.com, one iteration:
//
// r1 = y^2 + z^2;
//
// if (Cx < 0) || (x < sqrt(r1))
//     {x' = x^2 - r1 + Cx}
// else
//     {x' = -x^2 + r1 + Cx}
//
// r1 = - r1^-.5 * 2 * |x|;
//
// y' = r1 * (y^2 - z^2) + Cy;
// z' = r1 * 2 * y * z + Cz;
// lo32(d) / hi32(d) = low / high 32 bits of the IEEE double d (int(unpackDouble2x32(d).x / .y))

#group Benesi3Pow2
#group default

void mb3d_benesi3pow2_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float zz = z * z;
	float yy = y * y;
	float t1 = zz + yy;
	float t2 = sqrt(t1);
	float xx = x * x;
	float t3 = -2.0 / t2 * abs(x);
	float t4 = z * (y * t3);
	x = (x <= t2 || (m3_hi32(it.J1) & 0x80000000) != 0 ? xx - t1 : t1 - xx) + it.J1;
	y = (yy - zz) * t3 + it.J2;
	z = t4 + t4 + it.J3;
}
