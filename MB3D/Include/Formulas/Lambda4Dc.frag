#donotrun
// Lambda4Dc
// M3Formulas/Lambda4Dc.m3f from github.com/thargor6/mb3d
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
// This implementation uses a commutative quat product, I found the formula here; http://home.comcast.net/~cmdaven/hyprcplx.htm
//
// Lambda commutative 4D formula (approximate, not the exact Lambda formula)
// ----------------
// S is the quaternion that contains (x,y,z,w).
// K is the quaternion that contains (dx,dy,dz,dw).
// C is the quaternion that contains (Cx,Cy,Cz,Cw).
// Defining quat multiplication as follows (commutative rule);
// A q* B := ( Ax Bx - Ay By - Az Bz + Aw Bw , Ay Bx + Ax By - Aw Bz - Az Bw ,  Az Bx - Aw By + Ax Bz - Ay Bw , Aw Bx + Az By + Ay Bz + Ax Bw)
// A + B  := ( Ax + Bx , ... , Aw + Bw ) term by term sum
// ----------------
//
// S' = ( K - S q* S )
// Note that S q* S = (x^2-y^2-z^2-w^2,2xy,2xz,2wx)
// S'' = S' q* C
//
// ----------------
// FORMULA AND IMPLEMENTATION; 100% by Luca G.N. 2011.

#group Lambda4Dc
// dx
uniform float dx; slider[-2,1,2]
// dy
uniform float dy; slider[-2,0,2]
// dz
uniform float dz; slider[-2,0,2]
// dw
uniform float dw; slider[-2,0,2]
#group default

void mb3d_lambda4dc_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = y * y - x * x + z * z - w * w + dx;
	float t2 = x * y;
	float t3 = z * w;
	float t4 = -t2 - t2 + (t3 + t3) + dy;
	float t5 = x * z;
	float t6 = y * w;
	float t7 = -t5 - t5 + (t6 + t6) + dz;
	float t8 = x * w;
	float t9 = y * z;
	float t10 = -t8 - t8 + (-t9 - t9) + dw;
	x = t1 * it.J1 - t4 * it.J2 - t7 * it.J3 + t10 * it.J4;
	y = t4 * it.J1 + t1 * it.J2 - t10 * it.J3 - t7 * it.J4;
	z = t7 * it.J1 - t10 * it.J2 + t1 * it.J3 - t4 * it.J4;
	w = t10 * it.J1 + t7 * it.J2 + t4 * it.J3 + t1 * it.J4;
}
