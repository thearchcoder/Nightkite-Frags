#donotrun
// ManowarBulb
// M3Formulas/ManowarBulb.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DESCALE=1, SIPOWER=2, SSE2
// Parameters
//   Double         Power             default 8
//   Double         z-Mul             default -1
//   Double         Manowar strength  default -0.5
//   Double         Phoenix strength  default 0.5
//   3singleangles  Manowar rot       default 0
//
// Description:
// Attempt to realize a Manowar in 3D with triplex math.
// Manowar formula is a "blended" version of Mandelbrot; it was featured on Fractint.
// Phoenix is another simple Fractint formula (just add z*zscale to z^power).
//
// You can get some nice bulbs with this. A strong Manowar effect will "blow up" the bulb, creating more holes.
// Manowar's oldz can be rotated to create wild effects.
//
// The problem about Manowar is that it requires three temporary variables to work, so it was not previously done.
//
// TECHNICAL NOTES;
// This uses MMX registers as temporary vars. Not compatible with KaliLinComb, and very old computers.
//
// 1. If it is the 1st iteration;
// Set to 0 MMX0, MMX1 regs
// Else
// Load data stored in MMX0, MMX1 regs into the stack
// 2. Do the triplex exponentiation with x,y,z - do not save the data for now
// 3. Now move current x,y,z to MMX0, MMX1 regs
// 4a. Rotate & scale stack's "old x,y,z".
// 4b. Add z*PhoScale and C to "old x,y,z".
// 5. Add this vector to (x,y,z)^power, save to x,y,z
//
// Implemented by Luca G.N. 2011
// mod_trunc(a, b) = C fmod(a, b) = a - b * trunc(a / b), sign of a

#group ManowarBulb
// Power
uniform float Power; slider[-16,8,16]
// z-Mul
uniform float z_Mul; slider[-2,-1,2]
// Manowar strength
uniform float Manowar_strength; slider[-2,-0.5,2]
// Phoenix strength
uniform float Phoenix_strength; slider[-2,0.5,2]
// Manowar rot X
uniform float Manowar_rot_X; slider[-180,0,180]
// Manowar rot Y
uniform float Manowar_rot_Y; slider[-180,0,180]
// Manowar rot Z
uniform float Manowar_rot_Z; slider[-180,0,180]
#group default

mat3 mb3d_manowarbulb_m0;
float mb3d_manowarbulb_xmm0_d0;
float mb3d_manowarbulb_xmm0_d1;
float mb3d_manowarbulb_xmm1_d0;
float mb3d_manowarbulb_xmm1_d1;

void mb3d_manowarbulb_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float x0 = x;
	float y0 = y;
	float z0 = z;
	bool t1 = it.bFirstIt == 0;
	float t2 = atan(y0, x0) * Power;
	float yy = y0 * y0;
	float xx = x0 * x0;
	float t3 = atan(z0, sqrt(yy + xx)) * Power;
	float t4 = cos(t3);
	float t5 = Power * log2(sqrt(xx + (yy + z0 * z0)));
	float t6 = ((exp2(m3_mod_trunc(t5, 1.0)) - 1.0) + 1.0) * exp2(trunc(t5));
	float t7 = mb3d_manowarbulb_xmm0_d0 * Manowar_strength;
	float t8 = mb3d_manowarbulb_xmm0_d1 * Manowar_strength;
	float t9 = mb3d_manowarbulb_xmm1_d1 * Manowar_strength;
	x = t1 ? x0 : cos(t2) * t4 * t6 + (x0 * Phoenix_strength + (t7 * mb3d_manowarbulb_m0[0][0] + t8 * mb3d_manowarbulb_m0[0][1] + t9 * mb3d_manowarbulb_m0[0][2] + it.J1));
	y = t1 ? y0 : sin(t2) * t4 * t6 + (y0 * Phoenix_strength + (t7 * mb3d_manowarbulb_m0[1][0] + t8 * mb3d_manowarbulb_m0[1][1] + t9 * mb3d_manowarbulb_m0[1][2] + it.J2));
	z = t1 ? z0 : sin(t3) * t6 * z_Mul + (z0 * Phoenix_strength + (t7 * mb3d_manowarbulb_m0[2][0] + t8 * mb3d_manowarbulb_m0[2][1] + t9 * mb3d_manowarbulb_m0[2][2] + it.J3));
	it.bFirstIt = t1 ? it.bFirstIt + 1 : it.bFirstIt;
	mb3d_manowarbulb_xmm0_d0 = t1 ? 0.0 : x0;
	mb3d_manowarbulb_xmm0_d1 = t1 ? 0.0 : y0;
	mb3d_manowarbulb_xmm1_d0 = t1 ? 0.0 : z0;
	mb3d_manowarbulb_xmm1_d1 = t1 ? 0.0 : w;
}

void mb3d_manowarbulb_prepare() {
	mb3d_manowarbulb_m0 = m3_rot3(Manowar_rot_X, Manowar_rot_Y, Manowar_rot_Z);
	mb3d_manowarbulb_xmm0_d0 = 0.0;
	mb3d_manowarbulb_xmm0_d1 = 0.0;
	mb3d_manowarbulb_xmm1_d0 = 0.0;
	mb3d_manowarbulb_xmm1_d1 = 0.0;
}
