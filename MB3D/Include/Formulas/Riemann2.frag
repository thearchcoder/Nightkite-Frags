#donotrun
// Riemann2
// M3Formulas/Riemann2.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DESCALE=1
// Parameters
//   3singleangles  Rotation        default 0
//   Double         Scale           default 1
//   Double         RPow            default 2
//   Double         r-Shift         default -0.25
//   Double         s-Shift         default 0
//   Double         t-Shift         default 0
//   Double         x-Shift         default 1
//   Double         Sin-AddFold     default 0
//   Double         Smallest value  default 1e-05
// Constants: double const0 = 3.1415926535898, double const1 = 2
//
// Generalized from a msltoe formula;
// http://www.fractalforums.com/3d-fractal-generation/riemann-fractals/msg33500/#msg33500
// Use bailout=1.5 and miniter=2 to fix some weird things. This formula
// is very complicated, so renders may be slow.
//
// -------------------------------
//     (rotate xyz; can give cool effects, but also strange things)
//     r =sqrt(x*x+y*y+z*z);
//     r'=scale/sqrt(r);     // neg scale is cool - r' is temporary only
//     x=x*r';z=z*r';y=y*r';
//     uif (1-x) > smallest { // "unsigned if"
//     s = z/(1-x);
//     t = y/(1-x); } else {
//     s = z; t = y; // introduce discontinuities
//     }
//
//     w=1+s*s+t*t;
//
//     s=fabs(fabs(sin(pi*s+ssh)+sinaf));
//     t=fabs(fabs(sin(pi*t+tsh)+sinaf));
//
//     r=rsh+pow(r,rp*w);w=2/(1+s*s+t*t);
//     // original msltoe version; w=1+s*s+t*t;z=r*2*s/w;y=r*2*t/w;
//     // x=r*(-1+s*s+t*t)/w=r*(1-2/w); optimized & subst for speed
//     x=r*(1-w);
//     y=r*t*w;z=r*s*w;
//
//     x+=xsh; // y+=ysh;z+=zsh; shifting y,z leads to weirdness, so don't touch
// mod_trunc(a, b) = C fmod(a, b) = a - b * trunc(a / b), sign of a

#group Riemann2
// Rotation X
uniform float Rotation_X; slider[-180,0,180]
// Rotation Y
uniform float Rotation_Y; slider[-180,0,180]
// Rotation Z
uniform float Rotation_Z; slider[-180,0,180]
// Scale
uniform float Scale; slider[-2,1,2]
// RPow
uniform float RPow; slider[-4,2,4]
// r-Shift
uniform float r_Shift; slider[-2,-0.25,2]
// s-Shift
uniform float s_Shift; slider[-2,0,2]
// t-Shift
uniform float t_Shift; slider[-2,0,2]
// x-Shift
uniform float x_Shift; slider[-2,1,2]
// Sin-AddFold
uniform float Sin_AddFold; slider[-2,0,2]
// Smallest value
uniform float Smallest_value; slider[-2,1e-05,2]
#group default

mat3 mb3d_riemann2_m0;

void mb3d_riemann2_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = x * mb3d_riemann2_m0[2][0] + y * mb3d_riemann2_m0[2][1] + z * mb3d_riemann2_m0[2][2];
	float t2 = x * mb3d_riemann2_m0[0][0] + y * mb3d_riemann2_m0[0][1] + z * mb3d_riemann2_m0[0][2];
	float t3 = x * mb3d_riemann2_m0[1][0] + y * mb3d_riemann2_m0[1][1] + z * mb3d_riemann2_m0[1][2];
	float t4 = sqrt(t2 * t2 + (t3 * t3 + t1 * t1));
	float t5 = Scale / t4;
	float t6 = 1.0 - t2 * t5;
	float t7 = t6 <= Smallest_value ? 1.0 : 1.0 / t6;
	float t8 = t1 * t5 * t7;
	float t9 = abs(abs(sin(3.1415926535898 * t8 + s_Shift)) + Sin_AddFold);
	float t10 = t3 * t5 * t7;
	float t11 = abs(abs(sin(3.1415926535898 * t10 + t_Shift)) + Sin_AddFold);
	float t12 = 2.0 / (t9 * t9 + t11 * t11 + 1.0);
	float t13 = (t8 * t8 + t10 * t10 + 1.0) * RPow * log2(t4);
	float t14 = ((exp2(m3_mod_trunc(t13, 1.0)) - 1.0) + 1.0) * exp2(trunc(t13)) + r_Shift;
	x = (1.0 - t12) * t14 + x_Shift;
	y = t14 * t11 * t12;
	z = t14 * t9 * t12;
}

void mb3d_riemann2_prepare() {
	mb3d_riemann2_m0 = m3_rot3(Rotation_X, Rotation_Y, Rotation_Z);
}
