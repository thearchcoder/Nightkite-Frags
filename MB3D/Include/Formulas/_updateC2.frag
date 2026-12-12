#donotrun
// _updateC2
// M3Formulas/_updateC2.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   3singleangles  Rotate  default 0
//   Double         Scale   default 1
//   Double         AddX    default 0
//   Double         AddY    default 0
//   Double         AddZ    default 0
//
// Description:
//
// Mixes conditionally x,y,z and C in a strange way;
//
// if (x>Cx) swap(x,Cx);
// if (y>Cy) swap(y,Cy);
// if (z>Cz) swap(z,Cz);

#group _updateC2
// Rotate X
uniform float Rotate_X; slider[-180,0,180]
// Rotate Y
uniform float Rotate_Y; slider[-180,0,180]
// Rotate Z
uniform float Rotate_Z; slider[-180,0,180]
// Scale
uniform float Scale; slider[-2,1,2]
// AddX
uniform float AddX; slider[-2,0,2]
// AddY
uniform float AddY; slider[-2,0,2]
// AddZ
uniform float AddZ; slider[-2,0,2]
#group default

mat3 mb3d_updatec2_m0;

void mb3d_updatec2_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = (x * mb3d_updatec2_m0[0][0] + y * mb3d_updatec2_m0[0][1] + z * mb3d_updatec2_m0[0][2]) * Scale + AddX;
	bool t2 = t1 <= it.J1;
	float t3 = t2 ? it.J1 : t1;
	float t4 = (x * mb3d_updatec2_m0[1][0] + y * mb3d_updatec2_m0[1][1] + z * mb3d_updatec2_m0[1][2]) * Scale + AddY;
	bool t5 = t4 <= it.J2;
	float t6 = t5 ? it.J2 : t4;
	float t7 = (x * mb3d_updatec2_m0[2][0] + y * mb3d_updatec2_m0[2][1] + z * mb3d_updatec2_m0[2][2]) * Scale + AddZ;
	bool t8 = t7 <= it.J3;
	float t9 = t8 ? it.J3 : t7;
	x = t3 * mb3d_updatec2_m0[0][0] + t6 * mb3d_updatec2_m0[1][0] + t9 * mb3d_updatec2_m0[2][0] - AddX;
	y = t3 * mb3d_updatec2_m0[0][1] + t6 * mb3d_updatec2_m0[1][1] + t9 * mb3d_updatec2_m0[2][1] - AddY;
	z = t3 * mb3d_updatec2_m0[0][2] + t6 * mb3d_updatec2_m0[1][2] + t9 * mb3d_updatec2_m0[2][2] - AddZ;
	w = w * Scale;
	it.J1 = t2 ? t1 : it.J1;
	it.J2 = t5 ? t4 : it.J2;
	it.J3 = t8 ? t7 : it.J3;
}

void mb3d_updatec2_prepare() {
	mb3d_updatec2_m0 = m3_rot3(Rotate_X, Rotate_Y, Rotate_Z);
}
