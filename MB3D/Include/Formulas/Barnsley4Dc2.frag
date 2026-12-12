#donotrun
// Barnsley4Dc2
// M3Formulas/Barnsley4Dc2.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=5, DEOPTION=4, DESCALE=1
// Parameters
//   Double   dx          default 1
//   Double   dy          default 0
//   Double   dz          default 1
//   Double   dw          default 0
//   Double   w add       default 0
//   Double   Thresold 1  default 0
//   Double   Thresold 2  default 0
//   Integer  ConjMode    default 0
//   Integer  FlipMode    default 0
// Constants: double const0 = 0.5, double const1 = 2
//
// This is a 4-D extension of the (generalized) Barnsley conditional formula.
// This implementation uses a commutative quat product, as defined in Ron Barnett's UF formulas.
// Apparently he refers to the same algebra as I used in my Barnsley4Dc, but the result looks different,
// due to differences in the implementation (inclined vs straight cutting planes I think?).
// Another difference; this uses two conditional checks for x and z (not only one) + two thresolds
// The resulting shape is less symmetrical than the "classic" one
//
// Barnsley commutative 4D formula (Barnett)
// ----------------
//
// if ConjMode = ON
// Cy = -Cy // 2D flip
// endif
// if FlipMode = ON
// flip Cx & Cy
// endif
//
// // to have the same result probably we should check if x>T1 here. btw!...
//
// x' = x-w; y' = y+z; z' = x+w; w' = y-z; // and update x,y,z,w
// if x > T1
// x' = x + dx; y' = y + dy;
// else
// x' = x - dx; y' = y - dy;
// endif
// // and update...
// x' = x*Cx - y*Cy; y' = x*Cy + y*Cx; // should be a (x,y) * (Cx,Cy) emulation
// // and update...
// if z > T2
// z' = z + dz; w' = w + dw;
// else
// z' = z - dz; w' = w - dw;
// endif
// // and update...
// z' = z*Cz - w*Cw; w' = z*Cw + w*Cz; // should be a (z,w) * (Cz,Cw) emulation
// // and update...
//
// x' = (x+z)/2; y' = (y+w)/2; z' = (+y-w)/2; w' = (-x+z)/2; // and update x,y,z,w
// (Flip, Conj do NOT change really C value. Cx and Cy are stored in the stack and modified temporarily)
// ----------------
// FORMULA AND IMPLEMENTATION; 100% by Luca G.N. 2011.

#group Barnsley4Dc2
// dx
uniform float dx; slider[-2,1,2]
// dy
uniform float dy; slider[-2,0,2]
// dz
uniform float dz; slider[-2,1,2]
// dw
uniform float dw; slider[-2,0,2]
// w add
uniform float w_add; slider[-2,0,2]
// Thresold 1
uniform float Thresold_1; slider[-2,0,2]
// Thresold 2
uniform float Thresold_2; slider[-2,0,2]
// ConjMode
uniform int ConjMode; slider[0,0,10]
// FlipMode
uniform int FlipMode; slider[0,0,10]
#group default

void mb3d_barnsley4dc2_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = x - w;
	bool t2 = t1 < Thresold_1;
	float t3 = t2 ? t1 + dx : t1 - dx;
	bool t4 = FlipMode == 0;
	bool t5 = ConjMode == 0;
	float t6 = t5 ? it.J2 : -it.J2;
	float t7 = t4 ? it.J1 : t6;
	float t8 = t3 * t7;
	float t9 = y + z;
	float t10 = t2 ? t9 + dy : t9 - dy;
	float t11 = t4 ? t6 : it.J1;
	float t12 = t10 * t11;
	float t13 = t8 - t12;
	float t14 = x + w;
	bool t15 = t14 < Thresold_2;
	float t16 = t5 ? it.J4 : -it.J4;
	float t17 = t4 ? it.J3 : t16;
	float t18 = y - z;
	float t19 = t15 ? t18 + dw : t18 - dw;
	float t20 = t4 ? t16 : it.J3;
	float t21 = (t15 ? t14 + dz : t14 - dz) * t17 - t19 * t20;
	float t22 = t3 * t11 + t10 * t7;
	float t23 = t13 * t20 + t19 * t17 + w_add;
	x = 0.5 * (t13 + t21);
	y = 0.5 * (t22 + t23);
	z = 0.5 * (t22 - t23);
	w = 0.5 * (t12 - t8 + t21);
}
