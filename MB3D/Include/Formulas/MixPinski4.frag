#donotrun
// MixPinski4
// M3Formulas/MixPinski4.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DESCALE=0.2, ADESCALE=2, DEOPTION=6, RSTOP=1024, SIPOWER=2
// Parameters
//   Double         Scale     default 2
//   Double         CScale X  default 1
//   Double         CScale Y  default 1
//   Double         CScale Z  default 0.5
//   Double         CScale W  default 0.5
//   6singleangles  Rotation  default 0
//
// Description:
//
// NOTE: If the formula does not render correctly together with 3D formulas check "Disable analytical DE".
//
// A strange but intriguing fractal, that mixes Sierpinski and Menger folds. The amazing thing is that in 3D it does not work so well!
//
// MixPinski4(x,y,z,w){
//    r=x*x+y*y+z*z;
//    for(i=0;i<MI && r<bailout;i++){
//
//       if(z.x+z.y<0.0) z.xy = -z.yx;
//       if(z.x+z.z<0.0) z.xz = -z.zx;
//       if(z.y+z.z<0.0) z.zy = -z.yz;
//       if(z.x+z.w<0.0) z.xw = -z.wx;
//       if(z.y+z.w<0.0) z.yw = -z.wy;
//       if(z.z+z.w<0.0) z.zw = -z.wz;
//
//       rotate4D(x,y,z,w);
//
//       x=scale*x-CX*(scale-1);
//       y=scale*y-CY*(scale-1);
//       w=scale*w-CW*(scale-1);
//       z-=0.5*CZ*(scale-1)/scale;
//       z=-abs(-z);
//       z+=0.5*CZ*(scale-1)/scale;
//       z=scale*z;
//
//       r=x*x+y*y+z*z;
//    }
//    return sqrt(x*x+y*y+z*z)*scale^(-i);
//
// LUCA GN 2011

#group MixPinski4
// Scale
uniform float Scale; slider[-4,2,4]
// CScale X
uniform float CScale_X; slider[-2,1,2]
// CScale Y
uniform float CScale_Y; slider[-2,1,2]
// CScale Z
uniform float CScale_Z; slider[-2,0.5,2]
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

mat4 mb3d_mixpinski4_m0;

void mb3d_mixpinski4_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = y <= -x;
	float t2 = t1 ? y : -x;
	bool t3 = z <= t2;
	float t4 = t3 ? z : t2;
	bool t5 = w <= t4;
	float t6 = -(t5 ? w : t4);
	float t7 = t5 ? t4 : w;
	float t8 = t3 ? t2 : z;
	float t9 = -(t1 ? -x : y);
	bool t10 = t8 <= t9;
	float t11 = t10 ? t8 : t9;
	bool t12 = t7 <= t11;
	float t13 = -(t12 ? t7 : t11);
	float t14 = t12 ? t11 : t7;
	float t15 = -(t10 ? t9 : t8);
	bool t16 = t14 <= t15;
	float t17 = -(t16 ? t14 : t15);
	float t18 = t16 ? t15 : t14;
	float t19 = Scale - 1.0;
	float t20 = t19 / Scale * CScale_Z;
	x = (t6 * mb3d_mixpinski4_m0[1][0] + t13 * mb3d_mixpinski4_m0[1][1] + t17 * mb3d_mixpinski4_m0[1][2] + t18 * mb3d_mixpinski4_m0[1][3]) * Scale - t19 * CScale_X;
	y = (t6 * mb3d_mixpinski4_m0[0][0] + t13 * mb3d_mixpinski4_m0[0][1] + t17 * mb3d_mixpinski4_m0[0][2] + t18 * mb3d_mixpinski4_m0[0][3]) * Scale - t19 * CScale_Y;
	z = (t20 - abs(t6 * mb3d_mixpinski4_m0[2][0] + t13 * mb3d_mixpinski4_m0[2][1] + t17 * mb3d_mixpinski4_m0[2][2] + t18 * mb3d_mixpinski4_m0[2][3] - t20)) * Scale;
	w = (t6 * mb3d_mixpinski4_m0[3][0] + t13 * mb3d_mixpinski4_m0[3][1] + t17 * mb3d_mixpinski4_m0[3][2] + t18 * mb3d_mixpinski4_m0[3][3]) * Scale - t19 * CScale_W;
	it.Deriv1 = it.Deriv1 * Scale;
}

void mb3d_mixpinski4_prepare() {
	mb3d_mixpinski4_m0 = m3_rot4(Rotation_YZ, Rotation_XZ, Rotation_XY, Rotation_XW, Rotation_YW, Rotation_ZW);
}
