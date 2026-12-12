#donotrun
// _vanderpol2
// M3Formulas/_vanderpol2.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Double  Strength  default 1
//   Double  Alpha     default 0.7
//   Double  Beta      default 0.7
//   Double  Gamma     default 0.7
//   Double  Delta     default 0.2
//   Double  Epsilon   default 0.2
//   Double  Phi       default 0.2
//   Double  Rho       default 0.8
//   Double  r         default 1.4
//
// Description:
//
// Van der Pol modified chaotic system in 4D - variation with seven parameters and strength
// Formula by Luca GN 2011
//
// This deformation can be likely used alone ( or plus a _addC ) to show the solutions of the system, that look very odd.
// The solution changes much for small increments of the given constants.
// Use strength to get more solid/thin objects. Cut this attractor at z=0, x=0 ... to see amazing views.
//
// x' = (g x + a y + b z + c w) * Strength
// y' = d zw - a x + (a - r x^2) y
// z' = e yw - b x + (b - r x^2) z
// w' = f zy - c x + (c - r x^2) w
//
// Unlike "normal" Van der Pol attractor (two interfering oscillators), this uses three oscillators (y,z,w), and disturbing params are zw for y, etc.

#group _vanderpol2
// Strength
uniform float Strength; slider[-2,1,2]
// Alpha
uniform float Alpha; slider[-2,0.7,2]
// Beta
uniform float Beta; slider[-2,0.7,2]
// Gamma
uniform float Gamma_; slider[-2,0.7,2]
// Delta
uniform float Delta; slider[-2,0.2,2]
// Epsilon
uniform float Epsilon; slider[-2,0.2,2]
// Phi
uniform float Phi; slider[-2,0.2,2]
// Rho
uniform float Rho; slider[-2,0.8,2]
// r
uniform float r_; slider[-2.8,1.4,2.8]
#group default

void mb3d_vanderpol2_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float x0 = x;
	float y0 = y;
	float z0 = z;
	float t1 = -(x0 * x0) * r_;
	x = (x0 * Rho + y0 * Alpha + z0 * Beta + w * Gamma_) * Strength;
	y = Delta * z0 * w - Alpha * x0 + (t1 + Alpha) * y0;
	z = Epsilon * y0 * w - Beta * x0 + (t1 + Beta) * z0;
	w = Phi * z0 * y0 - Gamma_ * x0 + (t1 + Gamma_) * w;
}
