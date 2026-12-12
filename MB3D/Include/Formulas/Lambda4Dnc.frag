#donotrun
// Lambda4Dnc
// M3Formulas/Lambda4Dnc.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=5, DEOPTION=4, DESCALE=1, SIPOWER=2
// Parameters
//   Double  dx  default 1
//   Double  dy  default 0
//   Double  dz  default 0
//   Double  dw  default 0
//
// This is a 4-D extension of the (generalized and approximated) Lambda formula. Not the same as the real Lambda but close.
// This implementation uses the Hamilton non-commutative quat product, can be found in many sites for example; http://en.wikipedia.org/wiki/Quaternion
// I multiply S +- K by C (not vice-versa).
//
// Lambda non-commutative 4D formula (approximate, not the exact Lambda formula)
// ----------------
// S is the quaternion that contains (x,y,z,w).
// K is the quaternion that contains (dx,dy,dz,dw).
// C is the quaternion that contains (Cx,Cy,Cz,Cw).
// Defining quat multiplication as follows (non-commutative rule);
// A q* B := ( Ax Bx - Ay By - Az Bz - Aw Bw , Ax By + Ay Bx + Az Bw - Aw Bz ,  Ax Bz - Ay Bw + Az Bx + Aw By , Ax Bw + Ay Bz - Az By + Aw Bx)
// A + B  := ( Ax + Bx , ... , Aw + Bw ) term by term sum
// ----------------
//
// S' = ( K - S q* S )
// Note that S q* S = (x^2-y^2-z^2-w^2,2xy,2xz,2wx)
// S'' = S' q* C
//
// ----------------
// FORMULA AND IMPLEMENTATION; 100% by Luca G.N. 2011.

#group Lambda4Dnc
// dx
uniform float dx; slider[-2,1,2]
// dy
uniform float dy; slider[-2,0,2]
// dz
uniform float dz; slider[-2,0,2]
// dw
uniform float dw; slider[-2,0,2]
#group default

void mb3d_lambda4dnc_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = y * y - x * x + z * z + w * w + dx;
	float t2 = x * y;
	float t3 = -t2 - t2 + dy;
	float t4 = x * z;
	float t5 = -t4 - t4 + dz;
	float t6 = x * w;
	float t7 = -t6 - t6 + dw;
	x = t1 * it.J1 - t3 * it.J2 - t5 * it.J3 - t7 * it.J4;
	y = t1 * it.J2 + t3 * it.J1 + t5 * it.J4 - t7 * it.J3;
	z = t1 * it.J3 - t3 * it.J4 + t5 * it.J1 + t7 * it.J2;
	w = t1 * it.J4 + t3 * it.J3 - t5 * it.J2 + t7 * it.J1;
}
