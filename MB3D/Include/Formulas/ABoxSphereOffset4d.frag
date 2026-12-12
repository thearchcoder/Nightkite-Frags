#donotrun
// ABoxSphereOffset4d
// M3Formulas/ABoxSphereOffset4d.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=5, DESCALE=0.2, DEOPTION=5, RSTOP=1024, SIPOWER=2
// Parameters
//   Double    Scale            default 2
//   Boxscale  Min R            default 0.5
//   Double    Fold             default 1
//   Double    Sphere offset X  default 0
//   Double    Sphere offset Y  default 0
//   Double    Sphere offset Z  default 0
//   Double    Sphere offset W  default 0
//   Double    W add            default 0
//
// Description:
//
// A 4d "Amazing Box" (invented by TGlad) aka Mandbox variation,
// having an offset for the sphere folding:
//
// x = abs(x+Fold) - abs(x-Fold) - x - Sphere_offset_X
// y = abs(y+Fold) - abs(y-Fold) - y - Sphere_offset_Y
// z = abs(z+Fold) - abs(z-Fold) - z - Sphere_offset_Z
// w = abs(w+Fold) - abs(w-Fold) - w - Sphere_offset_W
// rr = x*x + y*y + z*z + w*w
// if rr < sqr(Min_R) then m = Scale/sqr(Min_R) else
// if rr < 1 then m = Scale/rr else m = Scale
// x = x * m + Sphere_offset_X + Cx
// y = y * m + Sphere_offset_Y + Cy
// z = z * m + Sphere_offset_Z + Cz
// w = w * m + Sphere_offset_W + W_add + Cw

#group ABoxSphereOffset4d
// Scale
uniform float Scale; slider[-4,2,4]
// Min R
uniform float Min_R; slider[-2,0.5,2]
// Fold
uniform float Fold; slider[-2,1,2]
// Sphere offset X
uniform float Sphere_offset_X; slider[-2,0,2]
// Sphere offset Y
uniform float Sphere_offset_Y; slider[-2,0,2]
// Sphere offset Z
uniform float Sphere_offset_Z; slider[-2,0,2]
// Sphere offset W
uniform float Sphere_offset_W; slider[-2,0,2]
// W add
uniform float W_add; slider[-2,0,2]
#group default

float mb3d_aboxsphereoffset4d_p_Scale_div_sqr_Min_R;
float mb3d_aboxsphereoffset4d_p_sqr_Min_R;

void mb3d_aboxsphereoffset4d_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = abs(x + Fold) - (abs(x - Fold) + x) - Sphere_offset_X;
	float t2 = abs(z + Fold) - (abs(z - Fold) + z) - Sphere_offset_Z;
	float t3 = abs(y + Fold) - (abs(y - Fold) + y) - Sphere_offset_Y;
	float t4 = abs(w + Fold) - (abs(w - Fold) + w) - Sphere_offset_W;
	float t5 = t2 * t2 + t3 * t3 + t1 * t1 + t4 * t4;
	float t6 = mb3d_aboxsphereoffset4d_p_sqr_Min_R <= t5 ? (t5 <= 1.0 ? Scale / t5 : Scale) : mb3d_aboxsphereoffset4d_p_Scale_div_sqr_Min_R;
	x = t1 * t6 + it.J1 + Sphere_offset_X;
	y = t3 * t6 + it.J2 + Sphere_offset_Y;
	z = t2 * t6 + it.J3 + Sphere_offset_Z;
	w = t4 * t6 + W_add + Sphere_offset_W + it.J4;
	it.Deriv1 = it.Deriv1 * t6;
}

void mb3d_aboxsphereoffset4d_prepare() {
	mb3d_aboxsphereoffset4d_p_Scale_div_sqr_Min_R = Scale / m3_sqr(max(1e-18, Min_R));
	mb3d_aboxsphereoffset4d_p_sqr_Min_R = m3_sqr(max(1e-18, Min_R));
}
