#donotrun
// FernTransform
// M3Formulas/FernTransform.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=21
// Parameters
//   Single       Offset farn      default 2
//   Single       Scale farn       default 1.14
//   Singleangle  Rotate farn      default 2.75
//   Singleangle  Rotate farn Z    default 1.5
//   Single       Scale branch 1   default 2.85
//   Singleangle  Rotate branch 1  default -67
//   Single       Scale branch 2   default 1.74
//   Singleangle  Rotate branch 2  default -68
//   Single       Offset branch 1  default 1.18
//   Single       Offset branch 2  default 0.95
//   Single       Clip Y           default 0.5
//
// Use for example with CylinderIFS [0.03,2,1,0,0,0,0,0,0] as first formula.

#group FernTransform
// Offset farn
uniform float Offset_farn; slider[-4,2,4]
// Scale farn
uniform float Scale_farn; slider[-2.28,1.14,2.28]
// Rotate farn
uniform float Rotate_farn; slider[-180,2.75,180]
// Rotate farn Z
uniform float Rotate_farn_Z; slider[-180,1.5,180]
// Scale branch 1
uniform float Scale_branch_1; slider[-5.7,2.85,5.7]
// Rotate branch 1
uniform float Rotate_branch_1; slider[-180,-67,180]
// Scale branch 2
uniform float Scale_branch_2; slider[-3.48,1.74,3.48]
// Rotate branch 2
uniform float Rotate_branch_2; slider[-180,-68,180]
// Offset branch 1
uniform float Offset_branch_1; slider[-2.36,1.18,2.36]
// Offset branch 2
uniform float Offset_branch_2; slider[-2,0.95,2]
// Clip Y
uniform float Clip_Y; slider[-2,0.5,2]
#group default

float mb3d_ferntransform_p_sin_Rotate_farn;
float mb3d_ferntransform_p_cos_Rotate_farn;
float mb3d_ferntransform_p_sin_Rotate_farn_Z;
float mb3d_ferntransform_p_cos_Rotate_farn_Z;
float mb3d_ferntransform_p_sin_Rotate_branch_1;
float mb3d_ferntransform_p_cos_Rotate_branch_1;
float mb3d_ferntransform_p_sin_Rotate_branch_2;
float mb3d_ferntransform_p_cos_Rotate_branch_2;

void mb3d_ferntransform_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Offset_farn <= -(abs(y) * Clip_Y + x);
	bool t2 = y >= 0.0;
	bool t3 = t1 || t2 || (!t1 && !t2 && !(-y >= 0.0));
	float t4 = z * Scale_farn;
	float t5 = y * Scale_farn;
	float t6 = (x + Offset_farn) * Scale_farn;
	float t7 = t5 * mb3d_ferntransform_p_sin_Rotate_farn + t6 * mb3d_ferntransform_p_cos_Rotate_farn;
	float t8 = x + Offset_branch_2;
	float t9 = t1 ? t4 * mb3d_ferntransform_p_sin_Rotate_farn_Z + t7 * mb3d_ferntransform_p_cos_Rotate_farn_Z : t2 ? (y * mb3d_ferntransform_p_sin_Rotate_branch_2 + t8 * mb3d_ferntransform_p_cos_Rotate_branch_2) * Scale_branch_2 : -y;
	float t10 = x + Offset_branch_1;
	float t11 = t1 ? t5 * mb3d_ferntransform_p_cos_Rotate_farn - t6 * mb3d_ferntransform_p_sin_Rotate_farn : t2 ? (y * mb3d_ferntransform_p_cos_Rotate_branch_2 - t8 * mb3d_ferntransform_p_sin_Rotate_branch_2) * Scale_branch_2 : x;
	x = t3 ? t9 : (-y * mb3d_ferntransform_p_sin_Rotate_branch_1 + t10 * mb3d_ferntransform_p_cos_Rotate_branch_1) * Scale_branch_1;
	y = t3 ? t11 : (-y * mb3d_ferntransform_p_cos_Rotate_branch_1 - t10 * mb3d_ferntransform_p_sin_Rotate_branch_1) * Scale_branch_1;
	z = t3 ? (t1 ? t4 * mb3d_ferntransform_p_cos_Rotate_farn_Z - t7 * mb3d_ferntransform_p_sin_Rotate_farn_Z : t2 ? z * Scale_branch_2 : z) : z * Scale_branch_1;
	it.VaryScale = t3 ? (t1 ? it.VaryScale * Scale_farn : t2 ? it.VaryScale * Scale_branch_2 : it.VaryScale) : it.VaryScale * Scale_branch_1;
}

void mb3d_ferntransform_prepare() {
	mb3d_ferntransform_p_sin_Rotate_farn = sin(radians(Rotate_farn));
	mb3d_ferntransform_p_cos_Rotate_farn = cos(radians(Rotate_farn));
	mb3d_ferntransform_p_sin_Rotate_farn_Z = sin(radians(Rotate_farn_Z));
	mb3d_ferntransform_p_cos_Rotate_farn_Z = cos(radians(Rotate_farn_Z));
	mb3d_ferntransform_p_sin_Rotate_branch_1 = sin(radians(Rotate_branch_1));
	mb3d_ferntransform_p_cos_Rotate_branch_1 = cos(radians(Rotate_branch_1));
	mb3d_ferntransform_p_sin_Rotate_branch_2 = sin(radians(Rotate_branch_2));
	mb3d_ferntransform_p_cos_Rotate_branch_2 = cos(radians(Rotate_branch_2));
}
