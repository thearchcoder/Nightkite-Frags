#donotrun
// Aexion1
// M3Formulas/Aexion1.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=5, DEOPTION=4, SIPOWER=2
// Parameters
//   Double  C add  default -1.35
//
// Description:
//
// A formula made by Aexion at fractalforums.com.
// It uses a modified quadray transformation of the coordinates:
//
// if FirstIt = 0 {
// inc(FirstIt)
// Cx = abs(Cx  + Cy + Cz) + C_add
// Cy = abs(-Cx - Cy + Cz) + C_add
// Cz = abs(-Cx + Cy - Cz) + C_add
// Cw = abs(Cx  - Cy - Cz) + C_add
// x = abs(x  + y + z) + C_add
// y = abs(-x - y + z) + C_add
// z = abs(-x + y - z) + C_add
// w = abs(x  - y - z) + C_add
// }
// x' = x*x - y*y + 2*w*z + Cx
// y' = y*y - x*x + 2*w*z + Cy
// z' = z*z - w*w + 2*x*y + Cz
// w' = w*w - z*z + 2*x*y + Cw
//
// Notice:
// Some formulas are also incrementing the FirstIt value, so a combination with those would not work properly.
// The transform makes a 4d mode necessary, but the 4d rotations are not very useful with this formula.

#group Aexion1
// C add
uniform float C_add; slider[-2.7,-1.35,2.7]
#group default

void mb3d_aexion1_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = it.bFirstIt == 0;
	float t2 = t1 ? C_add + abs(it.J1 - it.J2 - it.J3) : it.J4;
	float t3 = t1 ? abs(x + y + z) + C_add : x;
	float t4 = t1 ? abs(z - x - y) + C_add : y;
	float t5 = t3 * t3 - t4 * t4;
	float t6 = t1 ? abs(y - x - z) + C_add : z;
	float t7 = t1 ? abs(x - y - z) + C_add : w;
	float t8 = t6 * t7;
	float t9 = t8 + t8;
	float t10 = t1 ? abs(it.J1 + it.J2 + it.J3) + C_add : it.J1;
	float t11 = t1 ? abs(it.J3 - it.J1 - it.J2) + C_add : it.J2;
	float t12 = t6 * t6 - t7 * t7;
	float t13 = t3 * t4;
	float t14 = t13 + t13;
	float t15 = t1 ? abs(it.J2 - it.J1 - it.J3) + C_add : it.J3;
	it.J4 = t2;
	x = t5 + t9 + t10;
	y = t9 - t5 + t11;
	z = t12 + t14 + t15;
	w = t14 - t12 + t2;
	it.J1 = t10;
	it.J2 = t11;
	it.J3 = t15;
	it.bFirstIt = !t1 ? it.bFirstIt : it.bFirstIt + 1;
}
