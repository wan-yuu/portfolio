/* Five short lessons, as they'd be pasted into the sheet. Two cells each: the lesson and its quiz. */
window.LESSONS=[
{title:"Specific Heat",subject:"Chemistry",time:"40 minutes",lesson:String.raw`# Goals
- Explain why equal masses of different materials warm by different amounts.
- Calculate the heat an object gains or loses.
# Introduction
At noon, a metal slide can be too hot to touch while the puddle beside it is still cool. Both have been in the same sun for the same number of hours.
Think: What would you need to know about the metal and the water to explain the difference?
Answer: How much there is of each, and how much energy each one needs to warm by one degree.
# Lesson
**Specific heat** is the heat needed to raise the temperature of 1 kg of a material by 1 °C. Water needs 4,186 J. Copper needs only 385 J. Give 1 kg of each the same 4,186 J, and the water warms by 1 °C while the copper warms by almost 11 °C.
[Figure: heat | Specific heat of four common materials. Water needs far more energy per degree than any of the metals.]
The heat an object gains or loses depends on its mass, what it’s made of, and how much its temperature changes:
\[ Q = mc\,\Delta T \]
| \(Q\) | heat gained or lost | J
| \(m\) | mass | kg
| \(c\) | specific heat | \(\text{J}/(\text{kg}\cdot{}^\circ\text{C})\)
| \(\Delta T\) | final minus initial temperature | °C
The order in \(\Delta T = T_f - T_i\) matters. When something cools, \(\Delta T\) is negative, so \(Q\) is negative too. The sign tells you the object lost heat.
# Infobox
Why the coast stays mild: The sea takes in a lot of heat during the day with only a small rise in temperature, then gives it back slowly at night. Towns by the water get cooler afternoons and warmer nights than towns far inland.
# Worked example
A pot holds 0.50 kg of water at 25 °C. How much heat does the water absorb as it warms to 85 °C?
Step: Find the temperature change. | \Delta T = 85\,{}^\circ\text{C} - 25\,{}^\circ\text{C} = 60\,{}^\circ\text{C}
Step: Put the values into the equation. | Q = (0.50\ \text{kg})\left(4186\ \dfrac{\text{J}}{\text{kg}\cdot{}^\circ\text{C}}\right)(60\,{}^\circ\text{C})
Step: Multiply, then round once at the end. | Q = 125{,}580\ \text{J} \approx 1.3\times 10^{5}\ \text{J}
Answer: The water absorbs about \(1.3\times 10^{5}\ \text{J}\).
# Practice
1. A 2.0 kg aluminum pan cools from 180 °C to 30 °C. How much heat does it lose? Use \(c = 900\ \text{J}/(\text{kg}\cdot{}^\circ\text{C})\).
Answer: \(Q = (2.0)(900)(30-180) = -270{,}000\ \text{J}\), so the pan loses \(2.7\times 10^{5}\ \text{J}\).
2. A 0.25 kg block absorbs 4,500 J and warms by 40 °C. Find its specific heat, then use Figure 1 to name the metal.
Answer: \(c = \dfrac{Q}{m\,\Delta T} = \dfrac{4500}{(0.25)(40)} = 450\ \text{J}/(\text{kg}\cdot{}^\circ\text{C})\). It’s iron.
# Summary
- Specific heat is the energy that warms 1 kg of a material by 1 °C.
- A high specific heat means slow to warm and slow to cool.
- \(Q = mc\,\Delta T\), and a negative \(Q\) means heat was lost.
# Teacher note
Students often think metal is naturally colder than wood. Leave a metal spoon and a wooden spoon on the same table overnight, then measure both. They’re at the same temperature. The metal just draws heat from your hand faster.`,
quiz:String.raw`1. Equal masses of four materials absorb the same amount of heat. Which one warms the most?
A) Water
B) Aluminum
C) Copper
D) Iron
Answer: C
Why: Copper has the lowest specific heat of the four, so each joule warms it more.
2. How much heat warms 2.0 kg of iron by 10 °C? Use \(c = 450\ \text{J}/(\text{kg}\cdot{}^\circ\text{C})\).
A) 4,500 J
B) 9,000 J
C) 18,000 J
D) 90,000 J
Answer: B
Why: \(Q = (2.0)(450)(10) = 9000\ \text{J}\).
3. A cup of tea cools from 80 °C to 50 °C. What are the signs of \(\Delta T\) and \(Q\) for the tea?
A) Both are positive.
B) \(\Delta T\) is positive and \(Q\) is negative.
C) \(\Delta T\) is negative and \(Q\) is positive.
D) Both are negative.
Answer: D
Why: \(\Delta T = 50 - 80 = -30\,{}^\circ\text{C}\), and mass and specific heat are always positive, so \(Q\) is negative.
4. Two blocks of the same metal absorb the same heat. Block X has twice the mass of block Y. How do their temperature changes compare?
A) X changes half as much as Y.
B) X changes twice as much as Y.
C) They change by the same amount.
D) X changes four times as much as Y.
Answer: A
Why: \(\Delta T = \dfrac{Q}{mc}\). Doubling the mass halves the temperature change.`},
{title:"Boyle’s Law",subject:"Chemistry",time:"40 minutes",lesson:String.raw`# Goals
- Describe how the pressure and volume of a gas change together.
- Calculate a new pressure or volume when the temperature stays the same.
# Introduction
Cover the tip of a needle-free syringe with your thumb and push the plunger. It gets harder to push the farther it goes, even though no air is getting in or out.
Think: The amount of air hasn’t changed. What has?
Answer: The space it fills. The same particles now hit the walls more often, so the pressure is higher.
# Lesson
Gas pressure comes from particles hitting the walls of their container. Squeeze a gas into half the space and the particles hit the walls twice as often, so the pressure doubles.
**Boyle’s law** says that for a fixed amount of gas at a constant temperature, pressure times volume stays the same:
\[ P_1V_1 = P_2V_2 \]
| \(P_1,\ P_2\) | pressure before and after | kPa, atm
| \(V_1,\ V_2\) | volume before and after | L, mL
Pressure and volume are **inversely proportional**. Multiply one by a number and the other is divided by that same number.
[Figure: boyle | Pressure and volume of one gas sample at constant temperature. Each time the volume doubles, the pressure is cut in half.]
Any units will do, as long as both pressures use the same unit and both volumes use the same unit.
# Infobox
Breathing in: Your diaphragm moves down and your chest gets larger. The pressure in your lungs drops slightly below the pressure outside, and air flows in.
# Worked example
A gas fills 2.40 L at 105 kPa. It’s compressed to 0.800 L at the same temperature. What is its new pressure?
Step: Solve Boyle’s law for the new pressure. | P_2 = \dfrac{P_1V_1}{V_2}
Step: Put in the values. | P_2 = \dfrac{(105\ \text{kPa})(2.40\ \text{L})}{0.800\ \text{L}}
Step: Calculate, then check. A third of the volume should give three times the pressure. | P_2 = 315\ \text{kPa}
Answer: The new pressure is 315 kPa.
# Practice
1. A balloon holds 1.50 L of helium at 101 kPa. It rises to where the pressure is 75.0 kPa. What is its new volume if the temperature stays the same?
Answer: \(V_2 = \dfrac{(101)(1.50)}{75.0} = 2.02\ \text{L}\)
2. A gas at 250 kPa expands from 3.00 L to 10.0 L at constant temperature. What is its new pressure?
Answer: \(P_2 = \dfrac{(250)(3.00)}{10.0} = 75.0\ \text{kPa}\)
# Summary
- Gas pressure comes from particles hitting the walls.
- At constant temperature, less volume means more pressure.
- \(P_1V_1 = P_2V_2\) for a fixed amount of gas.
# Teacher note
Some students read “inversely proportional” as “goes down by the same amount.” Ask what happens to the pressure when 2 L becomes 4 L. Does it drop by 2, or is it divided by 2? Let them settle it with Figure 1.`,
quiz:String.raw`1. The volume of a gas triples at constant temperature. What happens to its pressure?
A) It becomes three times as high.
B) It becomes one third as high.
C) It drops by 3 kPa.
D) It stays the same.
Answer: B
Why: Pressure and volume are inversely proportional, so tripling one divides the other by 3.
2. A gas fills 6.0 L at 120 kPa. It’s compressed to 2.0 L at constant temperature. What is its new pressure?
A) 40 kPa
B) 120 kPa
C) 240 kPa
D) 360 kPa
Answer: D
Why: \(P_2 = \dfrac{(120)(6.0)}{2.0} = 360\ \text{kPa}\).
3. Why does the pressure rise when a gas is compressed at constant temperature?
A) The particles hit the walls more often.
B) The particles move faster.
C) The particles get smaller.
D) More particles enter the container.
Answer: A
Why: The particles keep the same average speed because the temperature is constant. They have less space, so they reach the walls more often.
4. Which two things must stay constant for \(P_1V_1 = P_2V_2\) to work?
A) Pressure and volume
B) Volume and temperature
C) Temperature and amount of gas
D) Pressure and amount of gas
Answer: C
Why: Changing the temperature or adding gas would change the pressure for another reason.`},
{title:"Mole Ratios",subject:"Chemistry",time:"50 minutes",lesson:String.raw`# Goals
- Read mole ratios from a balanced equation.
- Use a mole ratio to find how much of a substance reacts or forms.
# Introduction
A grilled cheese sandwich takes two slices of bread and one slice of cheese. If you have ten slices of bread and five of cheese, you know how many sandwiches you can make without weighing anything.
Think: How many can you make, and what did you use to work it out?
Answer: Five. The recipe gives the ratio: 2 bread to 1 cheese to 1 sandwich.
# Lesson
A balanced equation is a recipe that counts particles. This one makes ammonia:
\[ \ce{N2 + 3H2 -> 2NH3} \]
One molecule of nitrogen reacts with three molecules of hydrogen to form two molecules of ammonia. Scale everything up by the same number and the ratio holds, so you can read the coefficients as **moles**.
[Figure: moles | One nitrogen molecule and three hydrogen molecules form two ammonia molecules. Both sides have 2 nitrogen atoms and 6 hydrogen atoms.]
A **mole ratio** is a fraction made from two coefficients. Put the substance you want on top and the one you know at the bottom:
\[ n_{\text{want}} = n_{\text{know}} \times \dfrac{\text{coefficient you want}}{\text{coefficient you know}} \]
| \(n_{\text{want}}\) | amount of the substance you’re looking for | mol
| \(n_{\text{know}}\) | amount of the substance you were given | mol
Coefficients compare moles, not grams. If you’re given grams, convert to moles first.
# Infobox
Feeding crops: Most of the ammonia made this way becomes fertilizer. Plants feed in about three parts hydrogen to one part nitrogen, straight from the coefficients.
# Worked example
How many moles of ammonia form from 4.5 mol of hydrogen, with plenty of nitrogen?
Step: Read the ratio from the balanced equation. | \dfrac{2\ \text{mol}\ \ce{NH3}}{3\ \text{mol}\ \ce{H2}}
Step: Multiply so that moles of hydrogen cancel. | n = 4.5\ \text{mol}\ \ce{H2} \times \dfrac{2\ \text{mol}\ \ce{NH3}}{3\ \text{mol}\ \ce{H2}}
Step: Calculate. | n = 3.0\ \text{mol}\ \ce{NH3}
Answer: 3.0 mol of ammonia forms.
# Practice
1. Hydrogen burns to form water: \(\ce{2H2 + O2 -> 2H2O}\). How many moles of oxygen react with 5.0 mol of hydrogen?
Answer: \(5.0\ \text{mol}\ \ce{H2} \times \dfrac{1\ \text{mol}\ \ce{O2}}{2\ \text{mol}\ \ce{H2}} = 2.5\ \text{mol}\ \ce{O2}\)
2. In the same reaction, how many grams of water form from 3.00 mol of oxygen? Use 18.02 g/mol for water.
Answer: \(3.00 \times \dfrac{2}{1} = 6.00\ \text{mol}\ \ce{H2O}\), and \(6.00 \times 18.02 = 108\ \text{g}\)
# Summary
- Coefficients in a balanced equation give the ratio of moles.
- Put what you want on top and what you know at the bottom.
- Convert grams to moles before using a mole ratio.
# Teacher note
The usual slip is a flipped ratio. Have students write the substance next to every “mol” and cross out what cancels. If the known substance doesn’t cancel, the fraction is upside down.`,
quiz:String.raw`1. In \(\ce{N2 + 3H2 -> 2NH3}\), what is the mole ratio of \(\ce{H2}\) to \(\ce{NH3}\)?
A) 3 : 2
B) 2 : 3
C) 1 : 3
D) 1 : 2
Answer: A
Why: The coefficients are 3 for hydrogen and 2 for ammonia, in that order.
2. Magnesium burns: \(\ce{2Mg + O2 -> 2MgO}\). How many moles of \(\ce{MgO}\) form from 0.80 mol of \(\ce{Mg}\)?
A) 0.20 mol
B) 0.40 mol
C) 0.80 mol
D) 1.6 mol
Answer: C
Why: The ratio of magnesium to magnesium oxide is 2 : 2, so the amounts are equal.
3. Methane burns: \(\ce{CH4 + 2O2 -> CO2 + 2H2O}\). How much oxygen reacts with 3.0 mol of methane?
A) 1.5 mol
B) 2.0 mol
C) 3.0 mol
D) 6.0 mol
Answer: D
Why: \(3.0 \times \dfrac{2}{1} = 6.0\ \text{mol}\).
4. Why can’t you use coefficients to compare grams directly?
A) Mass isn’t conserved in a reaction.
B) Particles of different substances have different masses.
C) Coefficients change with temperature.
D) Only gases have mole ratios.
Answer: B
Why: A mole of nitrogen and a mole of hydrogen have the same number of molecules but very different masses.`},
{title:"Newton’s Second Law",subject:"Physics",time:"40 minutes",lesson:String.raw`# Goals
- Predict how net force and mass affect acceleration.
- Calculate net force, mass or acceleration.
# Introduction
Push an empty shopping cart and it takes off. Load it with rice and bottled water, push just as hard, and it barely picks up speed.
Think: What would make the full cart speed up like the empty one?
Answer: A harder push. More mass needs more force for the same acceleration.
# Lesson
An object accelerates when the forces on it don’t balance. The **net force** is what’s left after you add up all the forces with their directions. Acceleration points the same way as the net force.
[Figure: force | A 30 N push against 10 N of friction leaves a net force of 20 N to the right.]
Double the net force and the acceleration doubles. Double the mass and the acceleration is cut in half. **Newton’s second law** puts both together:
\[ F_{\text{net}} = ma \]
| \(F_{\text{net}}\) | net force | N
| \(m\) | mass | kg
| \(a\) | acceleration | \(\text{m/s}^2\)
One newton is the net force that gives a 1 kg object an acceleration of \(1\ \text{m/s}^2\). When the net force is zero, the acceleration is zero, and the object keeps whatever velocity it already had.
# Infobox
Why seat belts give a little: A belt that stretches slightly lets you stop over a longer time. Your speed changes by the same amount, but the acceleration is smaller, and so is the force on your chest.
# Worked example
A 12 kg crate is pushed to the right with 45 N. Friction pushes back with 15 N. What is the crate’s acceleration?
Step: Find the net force. Take right as positive. | F_{\text{net}} = 45\ \text{N} - 15\ \text{N} = 30\ \text{N}
Step: Solve for acceleration. | a = \dfrac{F_{\text{net}}}{m} = \dfrac{30\ \text{N}}{12\ \text{kg}}
Step: Calculate. | a = 2.5\ \text{m/s}^2
Answer: The crate accelerates at \(2.5\ \text{m/s}^2\) to the right.
# Practice
1. A net force of 900 N acts on a 1,200 kg car. What is its acceleration?
Answer: \(a = \dfrac{900}{1200} = 0.75\ \text{m/s}^2\)
2. A 60 kg skater speeds up at \(1.5\ \text{m/s}^2\) while friction pushes back with 20 N. How large is the forward push?
Answer: \(F_{\text{net}} = (60)(1.5) = 90\ \text{N}\), so the push is \(90 + 20 = 110\ \text{N}\).
# Summary
- Only an unbalanced force changes an object’s velocity.
- More net force gives more acceleration. More mass gives less.
- \(F_{\text{net}} = ma\), with force and acceleration in the same direction.
# Teacher note
Many students believe anything that moves must have a force pushing it along. Ask about a puck gliding across very smooth ice at a steady speed. Its velocity isn’t changing, so the net force on it is zero.`,
quiz:String.raw`1. The net force on a cart doubles while its mass stays the same. What happens to its acceleration?
A) It’s cut in half.
B) It stays the same.
C) It doubles.
D) It becomes four times as large.
Answer: C
Why: Acceleration is directly proportional to net force.
2. A 5.0 kg box is pulled with 25 N against 10 N of friction. What is its acceleration?
A) \(3.0\ \text{m/s}^2\)
B) \(5.0\ \text{m/s}^2\)
C) \(7.0\ \text{m/s}^2\)
D) \(15\ \text{m/s}^2\)
Answer: A
Why: The net force is \(25 - 10 = 15\ \text{N}\), and \(\dfrac{15}{5.0} = 3.0\ \text{m/s}^2\).
3. A puck slides in a straight line at constant speed. What is the net force on it?
A) It points the way the puck is moving.
B) It’s zero.
C) It points opposite to the motion.
D) It equals the puck’s weight.
Answer: B
Why: Constant velocity means zero acceleration, so the net force is zero.
4. The same net force acts on a 2 kg object and an 8 kg object. How do their accelerations compare?
A) They’re equal.
B) The 8 kg object’s is four times as large.
C) The 2 kg object’s is twice as large.
D) The 2 kg object’s is four times as large.
Answer: D
Why: It has one fourth of the mass, so it gets four times the acceleration.`},
{title:"Ohm’s Law",subject:"Physics",time:"40 minutes",lesson:String.raw`# Goals
- Describe how voltage, current and resistance are related.
- Calculate one of the three when you know the other two.
# Introduction
Connect a small bulb to one battery and it glows. Add a second battery in line with the first and the same bulb gets brighter.
Think: The bulb and the wires are the same. What did the second battery change?
Answer: The voltage. A bigger push drives more current through the same bulb.
# Lesson
**Voltage** is the push that drives charge around a circuit. **Current** is how much charge passes a point each second. **Resistance** is how strongly a material opposes that flow.
For many conductors at a steady temperature, current is directly proportional to voltage. This is **Ohm’s law**:
\[ V = IR \]
| \(V\) | voltage | volts (V)
| \(I\) | current | amperes (A)
| \(R\) | resistance | ohms (Ω)
[Figure: ohm | Voltage against current for two resistors. The steeper line belongs to the larger resistance.]
Plot voltage against current and a resistor that follows Ohm’s law gives a straight line through the origin. Its slope is the resistance. A bulb’s line curves upward instead, because the filament heats up and its resistance grows.
# Infobox
Protecting an LED: A small rise in voltage can send an LED’s current shooting up. A resistor in line with it keeps the current low enough that the LED doesn’t burn out.
# Worked example
A 220 Ω resistor is connected to a 9.0 V battery. What current flows through it, in milliamperes?
Step: Solve Ohm’s law for current. | I = \dfrac{V}{R}
Step: Put in the values. Keep extra digits for now. | I = \dfrac{9.0\ \text{V}}{220\ \Omega} = 0.04091\ \text{A}
Step: Convert to milliamperes, then round. | I = 40.91\ \text{mA} \approx 41\ \text{mA}
Answer: About 41 mA flows through the resistor.
# Practice
1. A current of 0.25 A flows through a 48 Ω resistor. What is the voltage across it?
Answer: \(V = (0.25\ \text{A})(48\ \Omega) = 12\ \text{V}\)
2. A heater draws 5.0 A from a 230 V supply. What is its resistance?
Answer: \(R = \dfrac{230\ \text{V}}{5.0\ \text{A}} = 46\ \Omega\)
# Summary
- Voltage pushes, current flows, and resistance opposes.
- With the same resistance, more voltage means more current.
- \(V = IR\). On a graph of voltage against current, the slope is the resistance.
# Teacher note
Students often say a resistor uses up current. Have them measure with an ammeter before and after it. The two readings match. What drops across the resistor is the voltage.`,
quiz:String.raw`1. The voltage across a fixed resistor triples. What happens to the current?
A) It drops to one third.
B) It stays the same.
C) It doubles.
D) It triples.
Answer: D
Why: With the same resistance, current is directly proportional to voltage.
2. A 4.0 Ω resistor is connected to a 12 V battery. What current flows through it?
A) 0.33 A
B) 3.0 A
C) 8.0 A
D) 48 A
Answer: B
Why: \(I = \dfrac{12\ \text{V}}{4.0\ \Omega} = 3.0\ \text{A}\).
3. Three resistors are plotted on one graph, with voltage on the vertical axis and current on the horizontal axis. Which has the most resistance?
A) The one with the flattest line
B) The one with the longest line
C) The one with the steepest line
D) They all have the same resistance.
Answer: C
Why: The slope of the line is \(\dfrac{V}{I}\), which is the resistance.
4. A 6.0 V battery drives 0.020 A through a resistor. What is the resistance?
A) 300 Ω
B) 30 Ω
C) 3.0 Ω
D) 0.12 Ω
Answer: A
Why: \(R = \dfrac{6.0\ \text{V}}{0.020\ \text{A}} = 300\ \Omega\).`}
];
