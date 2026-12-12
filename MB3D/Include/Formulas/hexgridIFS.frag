#donotrun
// hexgridIFS
// M3Formulas/hexgridIFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=20, SSE2
// Parameters
//   Double         Spacing          default 0.3
//   2doubles       Scale            default 2
//   2doubles       Z add            default 0
//   Double         Y add            default 0
//   Double         X add            default 0
//   Double         Grid styling     default 1.5
//   Integer        Apply scale+add  default 1
//   3singleangles  PlaneRot         default 0
//   Singleangle    Rho              default 180
//   Double         Final add        default 0.6
//   Double         zThick           default 0.1
// Constants: double const0 = 0.5, double const1 = 0.57735, double const2 = -0.866025, double const3 = -0.5, double const4 = 0.4330125
//
// Modified version of hextgrid, to show solid shapes instead of toruses.
// CutByUnrotZ allows you to get different effects if you use it together
// with non-zero PlaneRot X,Y.
//
// Luca GN 2012
// roundEven(x) rounds to nearest, ties to even (x87 default)

#group hexgridIFS
// Spacing
uniform float Spacing; slider[-2,0.3,2]
// Scale
uniform float Scale; slider[-4,2,4]
// Z add
uniform float Z_add; slider[-2,0,2]
// Y add
uniform float Y_add; slider[-2,0,2]
// X add
uniform float X_add; slider[-2,0,2]
// Grid styling
uniform float Grid_styling; slider[-3,1.5,3]
// Apply scale+add
uniform int Apply_scale_add; slider[0,1,10]
// PlaneRot X
uniform float PlaneRot_X; slider[-180,0,180]
// PlaneRot Y
uniform float PlaneRot_Y; slider[-180,0,180]
// PlaneRot Z
uniform float PlaneRot_Z; slider[-180,0,180]
// Rho
uniform float Rho; slider[-180,180,180]
// Final add
uniform float Final_add; slider[-2,0.6,2]
// zThick
uniform float zThick; slider[-2,0.1,2]
#group default

mat3 mb3d_hexgridifs_m0;
float mb3d_hexgridifs_p_sin_Rho;
float mb3d_hexgridifs_p_cos_Rho;

void mb3d_hexgridifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Apply_scale_add == 0;
	float t2 = x * Scale + X_add;
	float t3 = y * Scale + Y_add;
	float t4 = z * Scale + Z_add;
	float t5 = abs(t2 * mb3d_hexgridifs_m0[0][0] + t3 * mb3d_hexgridifs_m0[0][1] + t4 * mb3d_hexgridifs_m0[0][2] - Grid_styling);
	float t6 = roundEven(0.5 * (t5 / Grid_styling) - 0.5);
	float t7 = abs(t5 - (t6 + t6 + 1.0) * Grid_styling);
	float t8 = 0.57735 * Grid_styling;
	float t9 = abs(t2 * mb3d_hexgridifs_m0[1][0] + t3 * mb3d_hexgridifs_m0[1][1] + t4 * mb3d_hexgridifs_m0[1][2] - t8);
	float t10 = roundEven(0.5 * (t9 / t8) - 0.5);
	float t11 = abs(t9 - (t10 + t10 + 1.0) * t8);
	float t12 = -0.866025 * t7 - 0.5 * t11 + 0.4330125;
	float t13 = t12 - abs(t12);
	float t14 = abs(t7 + 0.866025 * t13);
	float t15 = abs(t11 + 0.5 * t13);
	float t16 = -0.866025 * t14 - 0.5 * t15 + 0.4330125;
	float t17 = t16 - abs(t16);
	float t18 = abs((t14 + 0.866025 * t17) * mb3d_hexgridifs_p_sin_Rho + abs(t15 + 0.5 * t17) * mb3d_hexgridifs_p_cos_Rho + Final_add);
	float t19 = abs(t2 * mb3d_hexgridifs_m0[2][0] + t3 * mb3d_hexgridifs_m0[2][1] + t4 * mb3d_hexgridifs_m0[2][2]) - zThick;
	float t20 = (t18 <= t19 ? t19 : t18) - Spacing;
	x = t1 ? x : t2;
	y = t1 ? y : t3;
	z = t1 ? z : t4;
	it.Rout = t1 ? t20 / Scale : t20;
	it.VaryScale = t1 ? it.VaryScale : it.VaryScale * Scale;
}

void mb3d_hexgridifs_prepare() {
	mb3d_hexgridifs_m0 = m3_rot3(PlaneRot_X, PlaneRot_Y, PlaneRot_Z);
	mb3d_hexgridifs_p_sin_Rho = sin(radians(Rho));
	mb3d_hexgridifs_p_cos_Rho = cos(radians(Rho));
}
