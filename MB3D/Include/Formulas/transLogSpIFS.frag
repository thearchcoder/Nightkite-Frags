#donotrun
// transLogSpIFS
// M3Formulas/transLogSpIFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=21
// Parameters
//   Double         Add X      default 0
//   Double         Add Y      default 0
//   Double         Add Z      default 0
//   3singleangles  Rotation   default 0
//   Integer        Bend       default 8
//   Integer        Arms       default 3
//   Double         Tightness  default 0.4
//   Double         R-Mul      default 1
// Constants: double const0 = 0.159154943, double const1 = 6.283185307, double const2 = 0.04, double const3 = 0.33333
//
// INSTRUCTIONS;
// Transform inspired by a formula by Knighty.
// Warning!
// It may deform a lot. Use a lower raystep!
// roundEven(x) rounds to nearest, ties to even (x87 default)

#group transLogSpIFS
// Add X
uniform float Add_X; slider[-2,0,2]
// Add Y
uniform float Add_Y; slider[-2,0,2]
// Add Z
uniform float Add_Z; slider[-2,0,2]
// Rotation X
uniform float Rotation_X; slider[-180,0,180]
// Rotation Y
uniform float Rotation_Y; slider[-180,0,180]
// Rotation Z
uniform float Rotation_Z; slider[-180,0,180]
// Bend
uniform int Bend; slider[0,8,16]
// Arms
uniform int Arms; slider[0,3,10]
// Tightness
uniform float Tightness; slider[-2,0.4,2]
// R-Mul
uniform float R_Mul; slider[-2,1,2]
#group default

mat3 mb3d_translogspifs_m0;

void mb3d_translogspifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = x + Add_X;
	float t2 = y + Add_Y;
	float t3 = z + Add_Z;
	float t4 = t1 * mb3d_translogspifs_m0[0][0] + t2 * mb3d_translogspifs_m0[0][1] + t3 * mb3d_translogspifs_m0[0][2];
	float t5 = t1 * mb3d_translogspifs_m0[1][0] + t2 * mb3d_translogspifs_m0[1][1] + t3 * mb3d_translogspifs_m0[1][2];
	float t6 = sqrt(t4 * t4 + t5 * t5) * R_Mul;
	float t7 = 0.159154943 * (Tightness * log2(t6));
	float t8 = 0.159154943 * atan(t5, t4);
	float t9 = float(Bend) * t7 + float(Arms) * t8;
	float t10 = float(Arms) * t7 - float(Bend) * t8;
	float t11 = (sqrt(t6) + 0.04) / it.VaryScale * sqrt(float(Arms) * float(Arms) + float(Bend) * float(Bend) + Tightness * Tightness);
	x = 6.283185307 * (roundEven(t9) - t9);
	y = 6.283185307 * (roundEven(t10) - t10);
	z = t1 * mb3d_translogspifs_m0[2][0] + t2 * mb3d_translogspifs_m0[2][1] + t3 * mb3d_translogspifs_m0[2][2];
	it.VaryScale = 0.33333 * t11;
}

void mb3d_translogspifs_prepare() {
	mb3d_translogspifs_m0 = m3_rot3(Rotation_X, Rotation_Y, Rotation_Z);
}
