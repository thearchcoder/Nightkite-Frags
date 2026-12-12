#donotrun
// koch_surf
// M3Formulas/koch_surf.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=5, DEOPTION=2, DESCALE=1, SIPOWER=1, RSTOP=5
// Parameters
//   Double         PFOrder        default 4
//   Double         PFShift (deg)  default 0
//   Double         PFShift x      default 0
//   Double         PFShift y      default 0
//   Double         YOff1          default 0.3333333333
//   Double         YOff2          default 0.3333333333
//   Double         Scale          default 2
//   Double         CScale Z       default 1
//   Double         CScale Y       default 0
//   Double         CScale X       default 0.3333333333
//   3singleangles  Rotation       default 0
//   Integer        Variation      default 0
// Constants: double const0 = 6.283185307, double const1 = 0.017453293
//
// From a Knighty's script, modified a bit;
//
// 	// Fold
// 	z.xy = polyfoldsym(z.xy,shiftx,shifty,angleshift);
// 	z.y=YOff-abs(z.y-YOff);
// 	z.x+=1./3.;if(z.z>z.x) z.xz=z.zx; z.x-=1./3.;
// 	// variation is
// 	// z.x+=1./3.;if(z.z>z.x) z.xz=z.zx; z.x-=1./3.;
// 	z.x-=1./3.;if(z.z>z.x) z.xz=z.zx; z.x+=1./3.; // normal formula
// 	z = Scale * (z + Offset);
// 	z = rot * z;
// 	z = z - Offset;
// ----------------
//
// FORMULA AND IMPLEMENTATION; Luca G.N. 2013
// roundEven(x) rounds to nearest, ties to even (x87 default)
// int(x) x87 conversion, 0x80000000 for NaN or out of range

#group koch_surf
// PFOrder
uniform float PFOrder; slider[-8,4,8]
// PFShift (deg)
uniform float PFShift_deg; slider[-2,0,2]
// PFShift x
uniform float PFShift_x; slider[-2,0,2]
// PFShift y
uniform float PFShift_y; slider[-2,0,2]
// YOff1
uniform float YOff1; slider[-2,0.3333333333,2]
// YOff2
uniform float YOff2; slider[-2,0.3333333333,2]
// Scale
uniform float Scale; slider[-4,2,4]
// CScale Z
uniform float CScale_Z; slider[-2,1,2]
// CScale Y
uniform float CScale_Y; slider[-2,0,2]
// CScale X
uniform float CScale_X; slider[-2,0.3333333333,2]
// Rotation X
uniform float Rotation_X; slider[-180,0,180]
// Rotation Y
uniform float Rotation_Y; slider[-180,0,180]
// Rotation Z
uniform float Rotation_Z; slider[-180,0,180]
// Variation
uniform int Variation; slider[0,0,10]
#group default

mat3 mb3d_koch_surf_m0;

void mb3d_koch_surf_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = (Variation & 1) == 0;
	float t2 = y + PFShift_y;
	float t3 = x + PFShift_x;
	float t4 = 0.017453293 * PFShift_deg;
	int t5 = int(roundEven((atan(t2, t3) + t4) / 6.283185307 * PFOrder));
	float t6 = 6.283185307 * (-float(t5) / PFOrder) + t4;
	float t7 = sin(t6);
	float t8 = cos(t6);
	float t9 = t2 * t7 - t3 * t8 - PFShift_x + YOff2;
	bool t10 = t9 <= z;
	float t11 = (t10 ? z : t9) - YOff2;
	float t12 = t11 - YOff2;
	float t13 = t10 ? t9 : z;
	bool t14 = t12 <= t13;
	float t15 = t11 + YOff2;
	bool t16 = t15 <= t13;
	float t17 = (t1 ? (t14 ? t13 : t12) + YOff2 : (t16 ? t13 : t15) - YOff2) + CScale_X;
	float t18 = t3 * t7 + t2 * t8;
	float t19 = YOff1 - abs(((Variation & 2) == 0 ? ((t5 & 1) == 0 ? -t18 : t18) : abs(t18)) - PFShift_y - YOff1) + CScale_Y;
	float t20 = (t1 ? (t14 ? t12 : t13) : t16 ? t15 : t13) + CScale_Z;
	x = (t17 * mb3d_koch_surf_m0[0][0] + t19 * mb3d_koch_surf_m0[0][1] + t20 * mb3d_koch_surf_m0[0][2]) * Scale - CScale_X;
	y = (t17 * mb3d_koch_surf_m0[1][0] + t19 * mb3d_koch_surf_m0[1][1] + t20 * mb3d_koch_surf_m0[1][2]) * Scale - CScale_Y;
	z = (t17 * mb3d_koch_surf_m0[2][0] + t19 * mb3d_koch_surf_m0[2][1] + t20 * mb3d_koch_surf_m0[2][2]) * Scale - CScale_Z;
	w = w * Scale;
}

void mb3d_koch_surf_prepare() {
	mb3d_koch_surf_m0 = m3_rot3(Rotation_X, Rotation_Y, Rotation_Z);
}
