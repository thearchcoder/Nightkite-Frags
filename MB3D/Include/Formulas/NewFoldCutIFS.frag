#donotrun
// NewFoldCutIFS
// M3Formulas/NewFoldCutIFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=20, SSE2
// Parameters
//   Double         IterScale           default -1.23
//   2doubles       Scale               default 1
//   2doubles       preZoff             default 0
//   Double         preYoff             default 0
//   Double         preXoff             default 0
//   Singleangle    XY final angle      default 90
//   Integer        Applysc/No restore  default -1
//   Double         XOff                default 0
//   Double         YOff                default 0.67
//   Double         ZOff                default 0.67
//   Integer        MaxIter (<32)       default 8
//   3singleangles  Rotation            default 6
// Constants: double const0 = 2000
// Has a loop
//
// Loosely inspired by a Knighty script, and by a sculpture
// seen in a Flickr album.
//
// Generates "cubic spirals" of various kinds.
// Moving adds/offsets results in different asymmetric
// shapes of various kinds.
//
// You can get a different type of intersection
// using a pos/negative "iterscale".
//
// To apply scale+add, USE 0 on the slider. (Unlike all
// other DIFS).
// The shapes generated in further iterations will be
// simple copies of the base, scaled + rotated.
// To apply scale+add, applying a complex effect
// to the iterated shapes, USE 1 on the slider.
// The shapes generated in further iterations will be
// more and more intricate.
//
// LucaGN 2015

#group NewFoldCutIFS
// IterScale
uniform float IterScale; slider[-2.46,-1.23,2.46]
// Scale
uniform float Scale; slider[-2,1,2]
// preZoff
uniform float preZoff; slider[-2,0,2]
// preYoff
uniform float preYoff; slider[-2,0,2]
// preXoff
uniform float preXoff; slider[-2,0,2]
// XY final angle
uniform float XY_final_angle; slider[-180,90,180]
// Applysc/No restore
uniform int Applysc_No_restore; slider[-2,-1,10]
// XOff
uniform float XOff; slider[-2,0,2]
// YOff
uniform float YOff; slider[-2,0.67,2]
// ZOff
uniform float ZOff; slider[-2,0.67,2]
// MaxIter (<32)
uniform int MaxIter_32; slider[0,8,16]
// Rotation X
uniform float Rotation_X; slider[-180,6,180]
// Rotation Y
uniform float Rotation_Y; slider[-180,6,180]
// Rotation Z
uniform float Rotation_Z; slider[-180,6,180]
#group default

float mb3d_newfoldcutifs_p_sin_XY_final_angle;
float mb3d_newfoldcutifs_p_cos_XY_final_angle;
mat3 mb3d_newfoldcutifs_m0;

void mb3d_newfoldcutifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Applysc_No_restore < 0;
	float t2 = x * Scale;
	float t3 = y * Scale;
	float t4 = z * Scale;
	int t5 = MaxIter_32 & 31;
	bool t6 = IterScale < 0.0;
	float vRout = 2000.0;
	float tmp90 = t2;
	float tmp82 = t3;
	float tmp74 = t4;
	float tmp26 = 1.0;
	int edx = t5 != 0 ? t5 : 1;
	for (;;) {
		int t33 = edx - 1;
		if (t33 <= 0) break;
		float t34 = (tmp90 * mb3d_newfoldcutifs_m0[2][0] + tmp82 * mb3d_newfoldcutifs_m0[2][1] + tmp74 * mb3d_newfoldcutifs_m0[2][2]) * IterScale;
		float t35 = (tmp90 * mb3d_newfoldcutifs_m0[1][0] + tmp82 * mb3d_newfoldcutifs_m0[1][1] + tmp74 * mb3d_newfoldcutifs_m0[1][2]) * IterScale;
		float t36 = (tmp90 * mb3d_newfoldcutifs_m0[0][0] + tmp82 * mb3d_newfoldcutifs_m0[0][1] + tmp74 * mb3d_newfoldcutifs_m0[0][2]) * IterScale;
		float t37 = abs(t35) < abs(t36) ? abs(t36) : abs(t35);
		float t38 = (abs(t34) < t37 ? t37 : abs(t34)) - 1.0;
		float t39 = abs(t34) - preZoff;
		float t40 = abs(t35) - preYoff;
		float t41 = abs(t36) - preXoff;
		bool t42 = t40 < t41;
		float t43 = t42 ? t41 : t40;
		bool t44 = t39 < t43;
		float t45 = t44 ? t39 : t43;
		float t46 = t42 ? t40 : t41;
		bool t47 = t45 < t46;
		float t48 = (t47 ? t45 : t46) - ZOff;
		float t49 = (t47 ? t46 : t45) - YOff;
		float t50 = (t44 ? t43 : t39) - XOff;
		bool t51 = t49 < t50;
		float t52 = t51 ? t50 : t49;
		bool t53 = t48 < t52;
		float t54 = t53 ? t52 : t48;
		float t55 = t53 ? t48 : t52;
		float t56 = t51 ? t49 : t50;
		bool t57 = t55 < t56;
		float t58 = t57 ? t56 : t55;
		float t59 = t54 * mb3d_newfoldcutifs_p_cos_XY_final_angle + t58 * mb3d_newfoldcutifs_p_sin_XY_final_angle;
		float t60 = t6 ? -t59 : t59;
		float t61 = abs(tmp26 * IterScale);
		float t62 = (t38 < t60 ? t60 : t38) / t61;
		bool t63 = Applysc_No_restore <= 0;
		vRout = t62 < vRout ? t62 : vRout;
		tmp90 = t63 ? t36 : t54;
		tmp82 = t63 ? t35 : t58;
		tmp74 = t63 ? t34 : t57 ? t55 : t56;
		tmp26 = t61;
		edx = t33;
	}
	float t7 = abs((tmp90 * mb3d_newfoldcutifs_m0[2][0] + tmp82 * mb3d_newfoldcutifs_m0[2][1] + tmp74 * mb3d_newfoldcutifs_m0[2][2]) * IterScale);
	float t8 = abs((tmp90 * mb3d_newfoldcutifs_m0[1][0] + tmp82 * mb3d_newfoldcutifs_m0[1][1] + tmp74 * mb3d_newfoldcutifs_m0[1][2]) * IterScale);
	float t9 = abs((tmp90 * mb3d_newfoldcutifs_m0[0][0] + tmp82 * mb3d_newfoldcutifs_m0[0][1] + tmp74 * mb3d_newfoldcutifs_m0[0][2]) * IterScale);
	float t10 = t8 < t9 ? t9 : t8;
	float t11 = (t7 < t10 ? t10 : t7) - 1.0;
	float t12 = t7 - preZoff;
	float t13 = t8 - preYoff;
	float t14 = t9 - preXoff;
	bool t15 = t13 < t14;
	float t16 = t15 ? t14 : t13;
	bool t17 = t12 < t16;
	float t18 = t17 ? t12 : t16;
	float t19 = t15 ? t13 : t14;
	bool t20 = t18 < t19;
	float t21 = (t20 ? t18 : t19) - ZOff;
	float t22 = (t20 ? t19 : t18) - YOff;
	float t23 = (t17 ? t16 : t12) - XOff;
	bool t24 = t22 < t23;
	float t25 = t24 ? t23 : t22;
	bool t26 = t21 < t25;
	float t27 = t26 ? t21 : t25;
	float t28 = t24 ? t22 : t23;
	float t29 = (t26 ? t25 : t21) * mb3d_newfoldcutifs_p_cos_XY_final_angle + (t27 < t28 ? t28 : t27) * mb3d_newfoldcutifs_p_sin_XY_final_angle;
	float t30 = t6 ? -t29 : t29;
	float t31 = (t11 < t30 ? t30 : t11) / abs(tmp26 * IterScale);
	float t32 = t31 < vRout ? t31 : vRout;
	x = t1 ? x : t2 + preXoff;
	y = t1 ? y : t3 + preYoff;
	z = t1 ? z : t4 + preZoff;
	it.Rout = t1 ? t32 : t32 / Scale;
	it.VaryScale = t1 ? it.VaryScale : it.VaryScale * Scale;
}

void mb3d_newfoldcutifs_prepare() {
	mb3d_newfoldcutifs_p_sin_XY_final_angle = sin(radians(XY_final_angle));
	mb3d_newfoldcutifs_p_cos_XY_final_angle = cos(radians(XY_final_angle));
	mb3d_newfoldcutifs_m0 = m3_rot3(Rotation_X, Rotation_Y, Rotation_Z);
}
