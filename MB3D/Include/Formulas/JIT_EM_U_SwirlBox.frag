#donotrun
// JIT_EM_U_SwirlBox
// EM_JIT_M3Formulas/JIT_EM_U_SwirlBox.m3f from github.com/thargor6/mb3d
// Status: translated from Pascal, matches bit for bit on 1800 random inputs
// Converted to single precision for Fragmentarium
//
// Translated from the Pascal source
// Options: DESCALE=0.1, SIPOW=2, VERSION=9
// Parameters
//   Double  Fold         default 1
//   Double  frequency    default 1
//   Double  scale        default 4
//   Double  spin         default 1
//   Double  Strangeness  default 1
//
// Formula version 1.1
//
// Formula generates very thin threads of swirl, what creates noise.
// The result is very DE dependant.
//
// But it can create some very natural shapes.
//
//  * * *
// By Edgar Malinovsky
// round_int(v) = Delphi Round(v) into an Integer. Rounds ties to even as a 64 bit int and keeps the low 32 bits signed. 0 for NaN or outside -2^63..2^63-1
// atan2(y, x) = GLSL atan(y, x) (Delphi ArcTan2, x87 fpatan)

#group JIT_EM_U_SwirlBox
// Fold
uniform float Fold; slider[-2,1,2]
// frequency
uniform float frequency; slider[-2,1,2]
// scale
uniform float scale; slider[-8,4,8]
// spin
uniform float spin; slider[-2,1,2]
// Strangeness
uniform float Strangeness; slider[-2,1,2]
#group default

void mb3d_jit_em_u_swirlbox_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float angx, angy, angz, radius, fisheye, fishdivisor;
	int intFold;
	intFold = m3_round_int(Fold);
	x = x + abs(x - float(intFold)) - abs(x + float(intFold));
	y = y + abs(y - float(intFold)) - abs(y + float(intFold));
	z = z + abs(z - float(intFold)) - abs(z + float(intFold));
	fishdivisor = scale / (Strangeness + 1.0);
	fisheye = (Strangeness + sqrt(x * x + y * y + z * z)) * fishdivisor;
	x = fisheye * x;
	y = fisheye * y;
	z = fisheye * z;
	radius = sqrt(x * x + y * y + z * z);
	angx = atan(radius, x);
	angy = atan(x, y);
	angz = atan(radius, z);
	x = cos(frequency * radius + spin * angx) * radius;
	y = sin(frequency * radius + spin * angy) * radius;
	z = sin(frequency * radius + spin * angz) * radius;
	x = x + it.J1;
	y = y + it.J3;
	z = z + it.J3;
}
