#donotrun
// Barnsley2_4Dc
// M3Formulas/Barnsley2_4Dc.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=5, DEOPTION=4, DESCALE=1, SIPOWER=2
// Parameters
//   Double  dx        default 1
//   Double  dy        default 0
//   Double  dz        default 0
//   Double  dw        default 0
//   Double  w add     default 0
//   Double  xCy mul   default 1
//   Double  yCx mul   default 1
//   Double  Thresold  default 0
//
// This is a 4-D extension of the (generalized) Barnsley 2 conditional formula.
// This implementation uses a commutative quat product, I found the formula here; http://home.comcast.net/~cmdaven/hyprcplx.htm
// Mset is not very interesting but Julia is very intriguing.
// Try to set the same values that you used in normal 2D Barnsley they all work.
// Also, try to use 4D rotations to explore an enormous number of variations (rotations will modify the condition).
// Remember that this formula is discontinue (acts like a scissor); so also the shapes always have sharp edges.
//
// Barnsley 2 commutative 4D formula
// ----------------
// S is the quaternion that contains (x,y,z,w+wadd).
// K is the quaternion that contains (dx,dy,dz,dw).
// C is the quaternion that contains (Cx,Cy,Cz,Cw).
// Defining quat multiplication as follows (commutative rule);
// A q* B := ( Ax Bx - Ay By - Az Bz + Aw Bw , Ay Bx + Ax By - Aw Bz - Az Bw ,  Az Bx - Aw By + Ax Bz - Ay Bw , Aw Bx + Az By + Ay Bz + Ax Bw)
// A + B  := ( Ax + Bx , ... , Aw + Bw ) term by term sum
// ----------------
//
// if (mul * Sx * Cy + mul * Sy * Cx > Thresold )
// S' = ( ( S + K ) q* C)
// else
// S' = ( ( S - K ) q* C)
// endif
// ----------------
// FORMULA AND IMPLEMENTATION; 100% by Luca G.N. 2011.

#group Barnsley2_4Dc
// dx
uniform float dx; slider[-2,1,2]
// dy
uniform float dy; slider[-2,0,2]
// dz
uniform float dz; slider[-2,0,2]
// dw
uniform float dw; slider[-2,0,2]
// w add
uniform float w_add; slider[-2,0,2]
// xCy mul
uniform float xCy_mul; slider[-2,1,2]
// yCx mul
uniform float yCx_mul; slider[-2,1,2]
// Thresold
uniform float Thresold; slider[-2,0,2]
#group default

void mb3d_barnsley2_4dc_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = x * it.J2 * xCy_mul + y * it.J1 * yCx_mul < Thresold;
	float t2 = t1 ? x + dx : x - dx;
	float t3 = t1 ? y + dy : y - dy;
	float t4 = t1 ? z + dz : z - dz;
	float t5 = t1 ? w + dw + w_add : w - dw + w_add;
	x = t2 * it.J1 - t3 * it.J2 - t4 * it.J3 + t5 * it.J4;
	y = t3 * it.J1 + t2 * it.J2 - t5 * it.J3 - t4 * it.J4;
	z = t4 * it.J1 - t5 * it.J2 + t2 * it.J3 - t3 * it.J4;
	w = t5 * it.J1 + t4 * it.J2 + t3 * it.J3 + t2 * it.J4;
}
