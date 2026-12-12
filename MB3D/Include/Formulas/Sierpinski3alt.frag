#donotrun
// Sierpinski3alt
// M3Formulas/Sierpinski3alt.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DESCALE=0.2, DEOPTION=2, SIPOWER=2, RSTOP=1024
// Parameters
//   Double         Scale      default 2
//   Double         CScale X   default 1
//   Double         CScale Y   default 1
//   Double         CScale Z   default 1
//   Double         Rot. dX    default 0.5
//   Double         Rot. dY    default 0.5
//   Double         Rot. dZ    default 0.5
//   3singleangles  Rotation2  default 0
//
// Alternate version of Sierpinski3.
// Instead of two rotations only one but with selectable center.
// Rotation1 is a pre-rotation in reality (less useful I think).
// It should be obvious that since you leave all rotations zero you will never notice any effect.
// Plus, you will see that dX and rotation X are independent; only dY and dZ will modify it.
// Same for all other axis.
//
// "Hacked" from Jesse's formula (Luca GN 2011). Idea taken from the original KIFS thread.

#group Sierpinski3alt
// Scale
uniform float Scale; slider[-4,2,4]
// CScale X
uniform float CScale_X; slider[-2,1,2]
// CScale Y
uniform float CScale_Y; slider[-2,1,2]
// CScale Z
uniform float CScale_Z; slider[-2,1,2]
// Rot. dX
uniform float Rot_dX; slider[-2,0.5,2]
// Rot. dY
uniform float Rot_dY; slider[-2,0.5,2]
// Rot. dZ
uniform float Rot_dZ; slider[-2,0.5,2]
// Rotation2 X
uniform float Rotation2_X; slider[-180,0,180]
// Rotation2 Y
uniform float Rotation2_Y; slider[-180,0,180]
// Rotation2 Z
uniform float Rotation2_Z; slider[-180,0,180]
#group default

mat3 mb3d_sierpinski3alt_m0;

void mb3d_sierpinski3alt_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = y <= -x;
	float t2 = t1 ? y : -x;
	bool t3 = z <= t2;
	float t4 = Rot_dX - (t3 ? z : t2);
	float t5 = t3 ? t2 : z;
	float t6 = -(t1 ? -x : y);
	bool t7 = t5 <= t6;
	float t8 = Rot_dY - (t7 ? t5 : t6);
	float t9 = (t7 ? t6 : t5) + Rot_dZ;
	float t10 = Scale - 1.0;
	x = (t4 * mb3d_sierpinski3alt_m0[0][0] + t8 * mb3d_sierpinski3alt_m0[0][1] + t9 * mb3d_sierpinski3alt_m0[0][2] - Rot_dX) * Scale - t10 * CScale_X;
	y = (t4 * mb3d_sierpinski3alt_m0[1][0] + t8 * mb3d_sierpinski3alt_m0[1][1] + t9 * mb3d_sierpinski3alt_m0[1][2] - Rot_dY) * Scale - t10 * CScale_Y;
	z = (t4 * mb3d_sierpinski3alt_m0[2][0] + t8 * mb3d_sierpinski3alt_m0[2][1] + t9 * mb3d_sierpinski3alt_m0[2][2] - Rot_dZ) * Scale - t10 * CScale_Z;
	w = w * Scale;
}

void mb3d_sierpinski3alt_prepare() {
	mb3d_sierpinski3alt_m0 = m3_rot3(Rotation2_X, Rotation2_Y, Rotation2_Z);
}
