#donotrun
// TrifoxComplexAngles
// M3Formulas/TrifoxComplexAngles.m3f from github.com/thargor6/mb3d
// Status: verified (2 runs only matched with x87 FPU set to double precision (its 80 bit registers round differently, so long chaotic loops make errors compound). 13 parameter sets redrawn because the original code never finishes with them. 10 runs skipped because a sin/cos argument went past 2^50, where the x87 uses its own 66 bit pi and stops reducing past 2^63)
// Converted to single precision for Fragmentarium
//
// Options: VERSION=8
// Parameters
//   Integer  Integer power R           default 2
//   Sreci2   Angle scale               default 0.75
//   Integer  Flip Theta-Phi (0,1)      default 0
//   Integer  Integer power Angle       default 2
//   Integer  Reciprocal R angle (0,1)  default 0
//   Single   Reciprocal fixing         default 0.1
//   Single   Z multiplier              default 1
// Has a loop
//
// As suggested by Christian Kleinhuis, theta and phi are raised to a complex power.
// The angles are scaled before and rescaled afterwards.
//
//
// Theta = ArcTan2(y,x)
// Phi = ArcTan2(z, Sqrt(x*x+y*y))
// R = IntPower(Sqrt(x*x+y*y+z*z), Integer_power_R)
//
// If Flip_Theta-Phi = 1 then Exchange(Theta, Phi)
// If Reciprocal_R_angle then Complex(Theta, Phi) /= (Dot(Complex(Theta, Phi)) + Reciprocal fixing)
// ComplexIntPower(Complex(Theta, Phi), Integer_power_Angle)
//
// x = R * Cos(Phi) * Cos(Theta) + Cx
// y = R * Cos(Phi) * Sin(Theta) + Cy
// z = R * Sin(Phi) * Z_multiplier + Cz

#group TrifoxComplexAngles
// Integer power R
uniform int Integer_power_R; slider[0,2,10]
// Angle scale
uniform float Angle_scale; slider[-2,0.75,2]
// Flip Theta-Phi (0,1)
uniform int Flip_Theta_Phi_0_1; slider[0,0,10]
// Integer power Angle
uniform int Integer_power_Angle; slider[0,2,10]
// Reciprocal R angle (0,1)
uniform int Reciprocal_R_angle_0_1; slider[0,0,10]
// Reciprocal fixing
uniform float Reciprocal_fixing; slider[-2,0.1,2]
// Z multiplier
uniform float Z_multiplier; slider[-2,1,2]
#group default

float mb3d_trifoxcomplexangles_p_rcp_Angle_scale;

void mb3d_trifoxcomplexangles_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Reciprocal_R_angle_0_1 == 0;
	bool t2 = Flip_Theta_Phi_0_1 == 0;
	float t3 = atan(z, sqrt(x * x + y * y)) * Angle_scale;
	float t4 = atan(y, x) * Angle_scale;
	float t5 = t2 ? t3 : t4;
	float t6 = t2 ? t4 : t3;
	float t7 = 1.0 / (t5 * t5 + t6 * t6 + Reciprocal_fixing);
	int eax = Integer_power_Angle;
	float st3 = 0.0;
	float st2 = 1.0;
	float st1 = t1 ? t5 : t5 * t7;
	float st0 = t1 ? t6 : t6 * t7;
	for (;;) {
		bool t12 = (eax & 1) == 1;
		int t13 = int(uint(eax) >> 1);
		if (t12 && t13 == 0) break;
		float t14 = st1 * st0;
		eax = t13;
		float st3_next = t12 ? st3 * st0 + st2 * st1 : st3;
		st2 = t12 ? st2 * st0 - st3 * st1 : st2;
		float st1_next = t14 + t14;
		st0 = st0 * st0 - st1 * st1;
		st3 = st3_next;
		st1 = st1_next;
	}
	float t8 = (st3 * st0 + st2 * st1) * mb3d_trifoxcomplexangles_p_rcp_Angle_scale;
	float t9 = (st2 * st0 - st3 * st1) * mb3d_trifoxcomplexangles_p_rcp_Angle_scale;
	float t10 = cos(t9);
	int eax_2 = Integer_power_R;
	float st1_2 = 1.0;
	float st0_2 = sqrt(it.Rout);
	for (;;) {
		bool t15 = (eax_2 & 1) == 1;
		int t16 = int(uint(eax_2) >> 1);
		if (t15 && t16 == 0) break;
		eax_2 = t16;
		st1_2 = t15 ? st1_2 * st0_2 : st1_2;
		st0_2 = st0_2 * st0_2;
	}
	float t11 = st1_2 * st0_2;
	x = cos(t8) * t10 * t11 + it.J1;
	y = t11 * (t10 * sin(t8)) + it.J2;
	z = sin(t9) * t11 * Z_multiplier + it.J3;
}

void mb3d_trifoxcomplexangles_prepare() {
	mb3d_trifoxcomplexangles_p_rcp_Angle_scale = 1.0 / max(1e-30, Angle_scale);
}
