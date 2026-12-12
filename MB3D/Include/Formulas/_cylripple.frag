#donotrun
// _cylripple
// M3Formulas/_cylripple.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DESCALE=.1, SIPOWER=2
// Parameters
//   3singleangles  Reference rotation    default 0
//   Double         Longitudinal (freq.)  default 6
//   Double         Longitudinal (ampl.)  default 0.05
//   Double         Trasverse (freq.)     default 12
//   Double         Trasverse (ampl.)     default 0.05
//   Integer        ByC (L)               default 0
//   Integer        ByC (T)               default 0
//
// Description:
// You are warned; this transform may slow down and/or cause de trouble.
// If used correctly it can give a cool "ripple" effect...
//
// 1)Rotates the reference axis by selected angles
// Use with caution this option! NOTE; this will NOT affect C!
// 2) calculate (rho,theta): = tocylindical(x,y) (or Cx,Cy if asked)
// (note that if you use c you may get a very odd result sometimes!)
// let t1=u;t2=v;
// 3) cylindrical waves:
// u = La*sin(Lf*u); v = Ta*sin(Tf*v);
// 4) (x,y) := invcyl(t1*(1+u+v),t2);
//
// 3)Rotates the reference axis at the inital position (transposed rot. matrix)
// NOTE; this will NOT affect C!
//
// 2011 - Luca GN

#group _cylripple
// Reference rotation X
uniform float Reference_rotation_X; slider[-180,0,180]
// Reference rotation Y
uniform float Reference_rotation_Y; slider[-180,0,180]
// Reference rotation Z
uniform float Reference_rotation_Z; slider[-180,0,180]
// Longitudinal (freq.)
uniform float Longitudinal_freq; slider[-12,6,12]
// Longitudinal (ampl.)
uniform float Longitudinal_ampl; slider[-2,0.05,2]
// Trasverse (freq.)
uniform float Trasverse_freq; slider[-24,12,24]
// Trasverse (ampl.)
uniform float Trasverse_ampl; slider[-2,0.05,2]
// ByC (L)
uniform int ByC_L; slider[0,0,10]
// ByC (T)
uniform int ByC_T; slider[0,0,10]
#group default

mat3 mb3d_cylripple_m0;

void mb3d_cylripple_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = ByC_L == 1;
	float t2 = x * mb3d_cylripple_m0[0][0] + y * mb3d_cylripple_m0[0][1] + z * mb3d_cylripple_m0[0][2];
	float t3 = x * mb3d_cylripple_m0[1][0] + y * mb3d_cylripple_m0[1][1] + z * mb3d_cylripple_m0[1][2];
	float t4 = sqrt(t2 * t2 + t3 * t3);
	float t5 = sqrt(it.J1 * it.J1 + it.J2 * it.J2);
	bool t6 = ByC_T == 1;
	float t7 = atan(t3, t2);
	float t8 = atan(it.J2, it.J1);
	float t9 = (t6 ? sin(t7 * Trasverse_freq) * Trasverse_ampl : sin(t8 * Trasverse_freq) * Trasverse_ampl) + 1.0;
	float t10 = ((t1 ? sin(t4 * Longitudinal_freq) * Longitudinal_ampl : sin(t5 * Longitudinal_freq) * Longitudinal_ampl) + t9) * (t1 ? t4 : t5);
	float t11 = t6 ? t7 : t8;
	float t12 = t10 * cos(t11);
	float t13 = t10 * sin(t11);
	float t14 = x * mb3d_cylripple_m0[2][0] + y * mb3d_cylripple_m0[2][1] + z * mb3d_cylripple_m0[2][2];
	x = t12 * mb3d_cylripple_m0[0][0] + t13 * mb3d_cylripple_m0[1][0] + t14 * mb3d_cylripple_m0[2][0];
	y = t12 * mb3d_cylripple_m0[0][1] + t13 * mb3d_cylripple_m0[1][1] + t14 * mb3d_cylripple_m0[2][1];
	z = t12 * mb3d_cylripple_m0[0][2] + t13 * mb3d_cylripple_m0[1][2] + t14 * mb3d_cylripple_m0[2][2];
}

void mb3d_cylripple_prepare() {
	mb3d_cylripple_m0 = m3_rot3(Reference_rotation_X, Reference_rotation_Y, Reference_rotation_Z);
}
