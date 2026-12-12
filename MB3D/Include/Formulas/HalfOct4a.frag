#donotrun
// HalfOct4a
// M3Formulas/HalfOct4a.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DESCALE=0.2, ADESCALE=1.1, DEOPTION=6, RSTOP=1024, SIPOWER=2
// Parameters
//   Double         Scale     default 2
//   Double         CScale X  default 0
//   Double         CScale Y  default 0.5
//   Double         CScale Z  default 1.5
//   Double         CScale W  default 0.5
//   6singleangles  Rotation  default 0
//
// Description:
// NOTE: If the formula does not render correctly together with 3D formulas check "Disable analytical DE".
//
// An attempt to make a 4D KIFS with half octahedral planes. w is folded like x,y,z:
//
//       if(x-y<0){x1=y;y=x;x=x1;}
//       if(x+y<0){x1=-y;y=-x;x=x1;}
//       if(x-z<0){x1=z;z=x;x=x1;}
//       if(x+z<0){x1=-z;z=-x;x=x1;}
//       if(x-w<0){x1=w;w=x;x=x1;}
//       if(x+w<0){x1=-w;w=-x;x=x1;}
//
// Half octahedral planes were defined in original KIFS thread.
// LUCA GN 2011

#group HalfOct4a
// Scale
uniform float Scale; slider[-4,2,4]
// CScale X
uniform float CScale_X; slider[-2,0,2]
// CScale Y
uniform float CScale_Y; slider[-2,0.5,2]
// CScale Z
uniform float CScale_Z; slider[-3,1.5,3]
// CScale W
uniform float CScale_W; slider[-2,0.5,2]
// Rotation YZ
uniform float Rotation_YZ; slider[-180,0,180]
// Rotation XZ
uniform float Rotation_XZ; slider[-180,0,180]
// Rotation XY
uniform float Rotation_XY; slider[-180,0,180]
// Rotation XW
uniform float Rotation_XW; slider[-180,0,180]
// Rotation YW
uniform float Rotation_YW; slider[-180,0,180]
// Rotation ZW
uniform float Rotation_ZW; slider[-180,0,180]
#group default

mat4 mb3d_halfoct4a_m0;

void mb3d_halfoct4a_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = 1.0 - Scale;
	bool t2 = y <= -x;
	float t3 = t2 ? -x : y;
	float t4 = -(t2 ? y : -x);
	bool t5 = t3 <= t4;
	float t6 = -(t5 ? t4 : t3);
	bool t7 = z <= t6;
	float t8 = t7 ? t6 : z;
	float t9 = -(t7 ? z : t6);
	bool t10 = t8 <= t9;
	float t11 = t10 ? t8 : t9;
	bool t12 = w <= t11;
	float t13 = t12 ? w : t11;
	float t14 = t12 ? t11 : w;
	float t15 = t5 ? t3 : t4;
	bool t16 = t14 <= t15;
	float t17 = t16 ? t14 : t15;
	float t18 = t16 ? t15 : t14;
	float t19 = t10 ? t9 : t8;
	bool t20 = t18 <= t19;
	float t21 = t20 ? t19 : t18;
	float t22 = t20 ? t18 : t19;
	x = CScale_X * t1 + (t13 * mb3d_halfoct4a_m0[0][0] + t17 * mb3d_halfoct4a_m0[0][1] + t21 * mb3d_halfoct4a_m0[0][2] + t22 * mb3d_halfoct4a_m0[0][3]) * Scale;
	y = CScale_Y * t1 + (t13 * mb3d_halfoct4a_m0[1][0] + t17 * mb3d_halfoct4a_m0[1][1] + t21 * mb3d_halfoct4a_m0[1][2] + t22 * mb3d_halfoct4a_m0[1][3]) * Scale;
	z = CScale_Z * t1 + (t13 * mb3d_halfoct4a_m0[2][0] + t17 * mb3d_halfoct4a_m0[2][1] + t21 * mb3d_halfoct4a_m0[2][2] + t22 * mb3d_halfoct4a_m0[2][3]) * Scale;
	w = CScale_W * t1 + (t13 * mb3d_halfoct4a_m0[3][0] + t17 * mb3d_halfoct4a_m0[3][1] + t21 * mb3d_halfoct4a_m0[3][2] + t22 * mb3d_halfoct4a_m0[3][3]) * Scale;
	it.Deriv1 = Scale * it.Deriv1;
}

void mb3d_halfoct4a_prepare() {
	mb3d_halfoct4a_m0 = m3_rot4(Rotation_YZ, Rotation_XZ, Rotation_XY, Rotation_XW, Rotation_YW, Rotation_ZW);
}
