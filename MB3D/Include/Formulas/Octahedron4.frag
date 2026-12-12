#donotrun
// Octahedron4
// M3Formulas/Octahedron4.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DESCALE=.2, ADESCALE=1, DEOPTION=6, RSTOP=1024, SIPOWER=2
// Parameters
//   Double         Scale     default 2
//   Double         CScale X  default 0
//   Double         CScale Y  default 1
//   Double         CScale Z  default 0
//   Double         CScale W  default 0
//   6singleangles  Rotation  default 0
//
// Description:
//
// See Sierpinski4, but instead of tetrahedral shapes you will get octahedral ones.
// This is my own formula.
//
// Source code;
//
// float Octahedron4(vec4 z)
// {
// 	// ... See Sierpinski4 until folding then
//
// 		// This is the hyper-octaedral folding
//      		x=abs(x);y=abs(y);z=abs(z);w=abs(w);
//       		if(x-y<0){x1=y;y=x;x=x1;}
//       		if(x-z<0){x1=z;z=x;x=x1;}
//       		if(y-z<0){y1=z;z=y;y=y1;}
//         // ... fold w like in Menger4 ... and finally
// 	// ... See Sierpinski4
// }
//
// LUCA GN 2011

#group Octahedron4
// Scale
uniform float Scale; slider[-4,2,4]
// CScale X
uniform float CScale_X; slider[-2,0,2]
// CScale Y
uniform float CScale_Y; slider[-2,1,2]
// CScale Z
uniform float CScale_Z; slider[-2,0,2]
// CScale W
uniform float CScale_W; slider[-2,0,2]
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

mat4 mb3d_octahedron4_m0;

void mb3d_octahedron4_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = 1.0 - Scale;
	bool t2 = abs(y) <= abs(x);
	float t3 = t2 ? abs(y) : abs(x);
	float t4 = -(t2 ? abs(x) : abs(y));
	bool t5 = t3 <= t4;
	float t6 = t5 ? t4 : t3;
	bool t7 = abs(w) <= t6;
	float t8 = t7 ? abs(w) : t6;
	float t9 = -(t5 ? t3 : t4);
	bool t10 = abs(z) <= t9;
	float t11 = t10 ? abs(z) : t9;
	float t12 = -(t10 ? t9 : abs(z));
	bool t13 = t11 <= t12;
	float t14 = -(t13 ? t11 : t12);
	bool t15 = t8 <= t14;
	float t16 = t15 ? t8 : t14;
	float t17 = t13 ? t12 : t11;
	bool t18 = t16 <= t17;
	float t19 = t18 ? t17 : t16;
	float t20 = t15 ? t14 : t8;
	float t21 = t7 ? t6 : abs(w);
	float t22 = t18 ? t16 : t17;
	x = CScale_X * t1 + (t19 * mb3d_octahedron4_m0[0][0] + t20 * mb3d_octahedron4_m0[0][1] + t21 * mb3d_octahedron4_m0[0][2] + t22 * mb3d_octahedron4_m0[0][3]) * Scale;
	y = CScale_Y * t1 + (t19 * mb3d_octahedron4_m0[1][0] + t20 * mb3d_octahedron4_m0[1][1] + t21 * mb3d_octahedron4_m0[1][2] + t22 * mb3d_octahedron4_m0[1][3]) * Scale;
	z = CScale_Z * t1 + (t19 * mb3d_octahedron4_m0[2][0] + t20 * mb3d_octahedron4_m0[2][1] + t21 * mb3d_octahedron4_m0[2][2] + t22 * mb3d_octahedron4_m0[2][3]) * Scale;
	w = CScale_W * t1 + (t19 * mb3d_octahedron4_m0[3][0] + t20 * mb3d_octahedron4_m0[3][1] + t21 * mb3d_octahedron4_m0[3][2] + t22 * mb3d_octahedron4_m0[3][3]) * Scale;
	it.Deriv1 = Scale * it.Deriv1;
}

void mb3d_octahedron4_prepare() {
	mb3d_octahedron4_m0 = m3_rot4(Rotation_YZ, Rotation_XZ, Rotation_XY, Rotation_XW, Rotation_YW, Rotation_ZW);
}
