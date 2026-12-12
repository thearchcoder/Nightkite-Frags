#donotrun
// helixIFS
// M3Formulas/helixIFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=20, SSE2
// Parameters
//   Double    Helix stretch        default 1
//   Double    Diameter 1           default 1
//   Double    Diameter 2           default 1
//   2doubles  Scale                default 1.6
//   Double    Z add                default 0
//   Double    Y add                default 0
//   Double    X add                default 0
//   Double    String radius        default 0.1
//   Integer   apply scale+add      default 1
//   Integer   Coord (0..2)         default 0
//   Integer   Helix count (1..16)  default 2
// Constants: double const0 = 10000
// Has a loop
//
// A helix shape.
//
// Coord defines the direction.
//
// High values of Helix stretch and the Diameters makes the distance estimate bad,
// meaning it needs lowering the Raystep multiplier to not overstep.

#group helixIFS
// Helix stretch
uniform float Helix_stretch; slider[-2,1,2]
// Diameter 1
uniform float Diameter_1; slider[-2,1,2]
// Diameter 2
uniform float Diameter_2; slider[-2,1,2]
// Scale
uniform float Scale; slider[-3.2,1.6,3.2]
// Z add
uniform float Z_add; slider[-2,0,2]
// Y add
uniform float Y_add; slider[-2,0,2]
// X add
uniform float X_add; slider[-2,0,2]
// String radius
uniform float String_radius; slider[-2,0.1,2]
// apply scale+add
uniform int apply_scale_add; slider[0,1,10]
// Coord (0..2)
uniform int Coord_0_2; slider[0,0,10]
// Helix count (1..16)
uniform int Helix_count_1_16; slider[0,2,10]
#group default

float mb3d_helixifs_xmm3_d0;
float mb3d_helixifs_xmm3_d1;
float mb3d_helixifs_xmm4_d0;
float mb3d_helixifs_xmm4_d1;

const float mb3d_helixifs_PI = 3.141592653589793;

void mb3d_helixifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = apply_scale_add == 0;
	float t2 = x * Scale + X_add;
	float t3 = y * Scale + Y_add;
	float t4 = z * Scale + Z_add;
	int t5 = (Helix_count_1_16 - 1) & 15;
	bool t6 = t5 <= 1;
	int t7 = t5 + 1;
	bool t8 = Coord_0_2 == 0;
	bool t9 = Coord_0_2 == 1;
	bool t10 = t8 || !t9;
	float t11 = t10 ? (t8 ? t4 : t2) : t4;
	float t12 = t10 ? t3 : t2;
	float t13 = mb3d_helixifs_PI / float(t7);
	int eax = t6 ? t5 : t7 - 1;
	float st0 = (t8 ? t2 : t9 ? t3 : t4) * Helix_stretch;
	float xmm0 = 10000.0;
	for (;;) {
		int t21 = eax - 1;
		if (t21 < 0) break;
		float t22 = t12 - cos(st0) * Diameter_2;
		float t23 = t11 - sin(st0) * Diameter_1;
		float t24 = sqrt(t22 * t22 + t23 * t23);
		eax = t21;
		st0 = st0 + (t6 ? mb3d_helixifs_PI : t13 + t13);
		xmm0 = xmm0 < t24 ? xmm0 : t24;
	}
	float t14 = t12 - cos(st0) * Diameter_2;
	float t15 = t14 * t14;
	float t16 = t11 - sin(st0) * Diameter_1;
	float t17 = t16 * t16;
	float t18 = sqrt(t15 + t17);
	float t19 = (xmm0 < t18 ? xmm0 : t18) - String_radius;
	float t20 = t17;
	x = t1 ? x : t2;
	y = t1 ? y : t3;
	z = t1 ? z : t4;
	it.Rout = t1 ? t19 / Scale : t19;
	it.VaryScale = t1 ? it.VaryScale : it.VaryScale * Scale;
	mb3d_helixifs_xmm3_d0 = t18;
	mb3d_helixifs_xmm3_d1 = t20;
	mb3d_helixifs_xmm4_d0 = t20;
	mb3d_helixifs_xmm4_d1 = t15;
}

void mb3d_helixifs_prepare() {
	mb3d_helixifs_xmm3_d0 = 0.0;
	mb3d_helixifs_xmm3_d1 = 0.0;
	mb3d_helixifs_xmm4_d0 = 0.0;
	mb3d_helixifs_xmm4_d1 = 0.0;
}
