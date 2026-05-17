import React, { useState, useEffect } from "react";
import "./style.css";

export default function App() {
  const [page, setPage] = useState("home");
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState("");
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const [selectedTest, setSelectedTest] = useState(1);
  const [showAnswers, setShowAnswers] = useState(false);
  const [answeredQuestions, setAnsweredQuestions] = useState([]);

  const [completedTests, setCompletedTests] = useState(
    JSON.parse(localStorage.getItem("completedTests")) || []
  );
  const [passedTests, setPassedTests] = useState(
    JSON.parse(localStorage.getItem("passedTests")) || []
  );

  const [testTimeLeft, setTestTimeLeft] = useState(30 * 60);
  const [testStarted, setTestStarted] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [darkMode, setDarkMode] = useState(
    JSON.parse(localStorage.getItem("darkMode")) || false
  );
  const [loading, setLoading] = useState(true);

  const passMark = 26;

  const questions = [
    {
      question: "What must you do if you notice signs of fatigue when driving at night?",
      options: ["Interrupt your journey for an adequate break", "Drive faster", "Drink cold water", "Ignore the feeling"],
      answer: "Interrupt your journey for an adequate break",
      explanation: "Fatigue reduces concentration and reaction time."
    },
    {
      question: "What strongly distracts you while driving?",
      options: ["Telephoning", "Checking mirrors", "Using indicators", "Watching traffic"],
      answer: "Telephoning",
      explanation: "Using a phone while driving is dangerous."
    },
    {
      question: "What can prevent you from hearing warning signals?",
      options: ["Having the radio on too loud", "Driving slowly", "Closing windows", "Using seat belts"],
      answer: "Having the radio on too loud",
      explanation: "Loud sound can stop you from hearing sirens and horns."
    },
    {
      question: "What can increase the intoxicating effect of alcohol?",
      options: ["Drinking on an empty stomach", "Sleeping well", "Eating food", "Cold weather"],
      answer: "Drinking on an empty stomach",
      explanation: "Alcohol affects the body faster on an empty stomach."
    },
    {
      question: "What can cause a dangerous traffic situation?",
      options: ["Excessive speed", "Driving carefully", "Using indicators", "Keeping distance"],
      answer: "Excessive speed",
      explanation: "Speed increases accident risk."
    },
    {
      question: "What must you remember when joining the Highway?",
      options: ["The traffic on the Highway has priority", "You have priority", "Stop immediately", "Drive slowly"],
      answer: "The traffic on the Highway has priority",
      explanation: "Traffic already on the Highway has right of way."
    },
    {
      question: "Why must safe distance be greater on a wet road?",
      options: ["Braking distances are greater", "Cars stop faster", "Tyres grip better", "Visibility improves"],
      answer: "Braking distances are greater",
      explanation: "Wet roads increase stopping distance."
    },
    {
      question: "How do you take tight bends?",
      options: ["Reduce speed before reaching the bend", "Accelerate through the bend", "Overtake in the bend", "Drive in neutral"],
      answer: "Reduce speed before reaching the bend",
      explanation: "Drivers should slow down before entering bends."
    },
    {
      question: "What should you do when visibility is reduced by fog?",
      options: ["Reduce speed", "Drive faster", "Overtake frequently", "Switch off headlights"],
      answer: "Reduce speed",
      explanation: "Drivers must adapt speed to visibility."
    },
    {
      question: "What should you do when an emergency vehicle approaches?",
      options: ["Give way immediately", "Race ahead", "Ignore the siren", "Stop in the middle of the road"],
      answer: "Give way immediately",
      explanation: "Emergency vehicles must be allowed to pass."
    },
    {
      question: "What must you do if you notice signs of fatigue when driving on open stretches of road at night?",
      options: [
        "Interrupt your journey for an adequate break",
        "Reduce speed and continue driving carefully",
        "Open the windows to remain alert",
        "Drive behind another vehicle for guidance"
      ],
      answer: "Interrupt your journey for an adequate break",
      explanation: "Fatigue seriously reduces concentration and reaction time."
    },
    
    {
      question: "How can fatigue be prevented on a long journey?",
      options: [
        "Well-timed and sufficient stops for rests",
        "Listening to loud music throughout the journey",
        "Driving at a constant speed for long periods",
        "Drinking coffee before starting the trip"
      ],
      answer: "Well-timed and sufficient stops for rests",
      explanation: "Regular rest stops help the driver remain alert."
    },
    
    {
      question: "What can diminish alertness in road traffic?",
      options: [
        "Strong emotions such as delight, annoyance or impatience",
        "Driving carefully in light traffic conditions",
        "Maintaining a safe following distance",
        "Adjusting mirrors before starting the journey"
      ],
      answer: "Strong emotions such as delight, annoyance or impatience",
      explanation: "Strong emotions distract the driver and reduce concentration."
    },
    
    {
      question: "What strongly distracts you while you are driving?",
      options: [
        "Telephoning while driving",
        "Checking mirrors regularly",
        "Observing road signs ahead",
        "Watching traffic at junctions"
      ],
      answer: "Telephoning while driving",
      explanation: "Using a phone while driving distracts attention from the road."
    },
    
    {
      question: "What can prevent you from hearing warning signals?",
      options: [
        "Having the radio on too loud",
        "Driving with the windows closed",
        "Driving at a lower speed than normal",
        "Using dipped headlights at night"
      ],
      answer: "Having the radio on too loud",
      explanation: "A loud radio can prevent the driver from hearing sirens or horns."
    },
    
    {
      question: "In general, how long does it take before alcohol is cleared from the bloodstream?",
      options: [
        "Approximately 10 hours",
        "Approximately 2 hours",
        "Approximately 30 minutes",
        "Approximately 4 hours"
      ],
      answer: "Approximately 10 hours",
      explanation: "Alcohol remains in the bloodstream for many hours."
    },
    
    {
      question: "What can increase the intoxicating effect of alcohol?",
      options: [
        "Drinking on an empty stomach",
        "Eating a heavy meal beforehand",
        "Drinking water together with alcohol",
        "Taking frequent rest breaks"
      ],
      answer: "Drinking on an empty stomach",
      explanation: "Alcohol is absorbed faster on an empty stomach."
    },
    
    {
      question: "What can be the effects of even small quantities of alcohol?",
      options: [
        "Delayed reactions and impaired judgement",
        "Improved concentration and awareness",
        "Better steering control at high speeds",
        "Improved night vision while driving"
      ],
      answer: "Delayed reactions and impaired judgement",
      explanation: "Even small amounts of alcohol reduce driving ability."
    },
    
    {
      question: "What effects can drugs have?",
      options: [
        "Intoxication and impaired awareness",
        "Improved concentration in heavy traffic",
        "Better judgement during overtaking",
        "Reduced stopping distance"
      ],
      answer: "Intoxication and impaired awareness",
      explanation: "Drugs impair judgement, coordination and concentration."
    },
    
    {
      question: "Which drugs can make a person temporarily unfit to drive?",
      options: [
        "Hashish and marijuana",
        "Vitamin supplements and minerals",
        "Painkillers prescribed for headaches only",
        "Cold drinks containing caffeine"
      ],
      answer: "Hashish and marijuana",
      explanation: "These drugs affect concentration and awareness."
    },
    
    {
      question: "Which persons are generally unfit to drive motor vehicles?",
      options: [
        "Persons who regularly take drugs",
        "Drivers who wear corrective glasses",
        "Drivers who avoid night driving",
        "Drivers who use seat belts correctly"
      ],
      answer: "Persons who regularly take drugs",
      explanation: "Drug use seriously affects safe driving ability."
    },
    
    {
      question: "May a person who has just smoked a hashish cigarette drive a motor vehicle?",
      options: [
        "No, because he or she could be unfit to drive",
        "Yes, provided the journey is short",
        "Yes, if traffic conditions are light",
        "Yes, provided no alcohol was consumed"
      ],
      answer: "No, because he or she could be unfit to drive",
      explanation: "Hashish affects judgement and concentration."
    },
    
    {
      question: "What are the possible effects of hashish consumption?",
      options: [
        "Dangerous hallucinations and intoxication",
        "Improved judgement in difficult situations",
        "Better reaction times in emergencies",
        "Improved awareness of danger"
      ],
      answer: "Dangerous hallucinations and intoxication",
      explanation: "Hashish may distort perception and judgement."
    },
    
    {
      question: "What can happen after consuming hashish?",
      options: [
        "Diminished awareness of danger",
        "Improved control at high speed",
        "Better concentration in traffic",
        "More accurate judgement of distance"
      ],
      answer: "Diminished awareness of danger",
      explanation: "Drivers under the influence may underestimate risks."
    },
    
    {
      question: "What can happen after consuming hashish?",
      options: [
        "Impaired attention and concentration",
        "Improved coordination and balance",
        "Faster reactions in emergencies",
        "Improved traffic awareness"
      ],
      answer: "Impaired attention and concentration",
      explanation: "Hashish reduces attention and concentration."
    },
    {
      question: "What do you think of drivers who travel too fast under pressure of time?",
      options: [
        "Pressure of time is no justification for ignoring traffic regulations",
        "Driving faster is acceptable if traffic is light",
        "Experienced drivers may exceed the speed limit safely",
        "It is acceptable provided no pedestrians are nearby"
      ],
      answer: "Pressure of time is no justification for ignoring traffic regulations",
      explanation: "Traffic regulations must always be obeyed."
    },
    
    {
      question: "A car with a young driver stops next to you at a red traffic light. He challenges you to race when the light changes. How do you react?",
      options: [
        "Remain cool and let the other driver drive off",
        "Accelerate quickly but remain within the speed limit",
        "Accept the challenge if the road is clear",
        "Drive closely behind the other vehicle"
      ],
      answer: "Remain cool and let the other driver drive off",
      explanation: "Drivers should avoid dangerous competition on public roads."
    },
    
    {
      question: "What can cause unnecessary obstructions?",
      options: [
        "Vehicles proceeding too slowly for no good reason",
        "Keeping a long following distance in wet conditions",
        "Reducing speed before entering a bend",
        "Allowing pedestrians to cross safely"
      ],
      answer: "Vehicles proceeding too slowly for no good reason",
      explanation: "Unnecessarily slow driving may obstruct traffic flow."
    },
    
    {
      question: "What can present a danger in road traffic?",
      options: [
        "Worn tyres",
        "Regularly adjusted mirrors",
        "Correct tyre pressure",
        "Clean vehicle windows"
      ],
      answer: "Worn tyres",
      explanation: "Worn tyres reduce grip and increase stopping distance."
    },
    
    {
      question: "What can cause a dangerous traffic situation?",
      options: [
        "Excessive speed",
        "Driving with dipped headlights",
        "Maintaining a safe distance",
        "Checking mirrors frequently"
      ],
      answer: "Excessive speed",
      explanation: "Speed reduces the driver's ability to react safely."
    },
    
    {
      question: "What can cause a dangerous situation while driving?",
      options: [
        "Cutting corners",
        "Reducing speed before bends",
        "Using indicators in good time",
        "Driving in the correct lane"
      ],
      answer: "Cutting corners",
      explanation: "Cutting corners can lead to collisions with oncoming traffic."
    },
    
    {
      question: "What can cause a dangerous situation in traffic?",
      options: [
        "Brakes which engage heavily on one side",
        "Keeping both hands on the steering wheel",
        "Maintaining the correct tyre pressure",
        "Using headlights during poor visibility"
      ],
      answer: "Brakes which engage heavily on one side",
      explanation: "Uneven braking affects vehicle control."
    },
    
    {
      question: "What is important regarding official registration plates?",
      options: [
        "They must be securely attached at the correct places",
        "They may be partly covered by accessories",
        "They only need to be visible during the day",
        "They may be temporarily removed while parked"
      ],
      answer: "They must be securely attached at the correct places",
      explanation: "Registration plates must remain clearly visible."
    },
    
    {
      question: "When is a new car due for its first official inspection?",
      options: [
        "After three years",
        "After six months",
        "After one year",
        "After five years"
      ],
      answer: "After three years",
      explanation: "New vehicles have a specific inspection period."
    },
    
    {
      question: "At which intervals must you submit your vehicle for exhaust testing?",
      options: [
        "Every 12 months",
        "Every 3 months",
        "Every 5 years",
        "Only after repairs"
      ],
      answer: "Every 12 months",
      explanation: "Vehicles require regular exhaust inspections."
    },
    
    {
      question: "What is required when your vehicle is no longer covered by motor liability insurance?",
      options: [
        "The vehicle may no longer be used in road traffic",
        "The vehicle may only be driven during the day",
        "The vehicle may still be used for short journeys",
        "The vehicle may be driven at reduced speed only"
      ],
      answer: "The vehicle may no longer be used in road traffic",
      explanation: "Motor liability insurance is compulsory."
    },
    
    {
      question: "What are you allowed to use the left-hand hard shoulder for?",
      options: [
        "Stopping and parking",
        "Overtaking slow-moving traffic",
        "Turning around when lost",
        "Driving continuously in heavy traffic"
      ],
      answer: "Stopping and parking",
      explanation: "The hard shoulder is mainly for emergencies and stopping."
    },
    
    {
      question: "What frequently leads to serious accidents when overtaking on highways?",
      options: [
        "Driving too close to the vehicle in front",
        "Using mirrors before overtaking",
        "Keeping to the left lane after overtaking",
        "Reducing speed in poor visibility"
      ],
      answer: "Driving too close to the vehicle in front",
      explanation: "Following too closely reduces reaction time."
    },
    
    {
      question: "What must you remember when joining the highway?",
      options: [
        "Traffic already on the highway has priority",
        "Vehicles entering the highway always have priority",
        "Drivers must stop at the end of the slip road",
        "Vehicles entering from the left have right of way"
      ],
      answer: "Traffic already on the highway has priority",
      explanation: "Drivers joining must give way to highway traffic."
    },
    
    {
      question: "What should you do if a driver is following you closely on the highway and flashing headlights?",
      options: [
        "Move over to the left lane when safe",
        "Brake lightly to warn the driver behind",
        "Accelerate to increase the gap ahead",
        "Remain in your lane to maintain speed"
      ],
      answer: "Move over to the left lane when safe",
      explanation: "Allow faster traffic to pass safely."
    },
    {
      question: "What must you be prepared for in busy streets?",
      options: [
        "Pedestrians suddenly stepping into the roadway",
        "Vehicles reversing at high speed from parking areas",
        "Traffic lights changing without warning",
        "Road signs being temporarily removed"
      ],
      answer: "Pedestrians suddenly stepping into the roadway",
      explanation: "Drivers must always expect sudden pedestrian movement in busy streets."
    },
    
    {
      question: "Where must you particularly reckon with dirt on the roadway?",
      options: [
        "At junctions with farm tracks",
        "Near pedestrian crossings in towns",
        "At controlled intersections only",
        "Along dual carriageways in cities"
      ],
      answer: "At junctions with farm tracks",
      explanation: "Farm vehicles often leave mud or dirt on the road."
    },
    
    {
      question: "Why must the safe distance maintained be much greater on a wet roadway?",
      options: [
        "Braking distances are greater",
        "Vehicles travel faster on wet roads",
        "Steering becomes lighter at high speed",
        "Road signs are less visible"
      ],
      answer: "Braking distances are greater",
      explanation: "Wet roads reduce tyre grip and increase stopping distance."
    },
    
    {
      question: "Where does driving fast often lead to accidents?",
      options: [
        "At pedestrian crossings",
        "At fuel stations during daylight",
        "On roads with little traffic",
        "Near parking areas only"
      ],
      answer: "At pedestrian crossings",
      explanation: "Drivers may not stop in time for pedestrians."
    },
    
    {
      question: "Where is fast driving particularly dangerous?",
      options: [
        "At blind spots",
        "On long straight roads",
        "Near service stations",
        "At parking entrances"
      ],
      answer: "At blind spots",
      explanation: "Drivers cannot clearly see hazards ahead."
    },
    
    {
      question: "How should you take tight bends?",
      options: [
        "Reduce speed before reaching the bend",
        "Accelerate while entering the bend",
        "Brake sharply in the middle of the bend",
        "Drive close to the centre of the road"
      ],
      answer: "Reduce speed before reaching the bend",
      explanation: "Drivers should slow down before entering bends."
    },
    
    {
      question: "What must you reckon with behind a bend?",
      options: [
        "A slowly moving vehicle ahead",
        "A traffic officer directing traffic",
        "Road signs being removed",
        "Vehicles parked across both lanes"
      ],
      answer: "A slowly moving vehicle ahead",
      explanation: "Drivers should expect hidden hazards beyond bends."
    },
    
    {
      question: "Why does driving on certain stretches of road require greater alertness?",
      options: [
        "A vehicle may approach from the opposite direction",
        "Road markings may become brighter",
        "Fuel consumption may increase suddenly",
        "The road surface may become smoother"
      ],
      answer: "A vehicle may approach from the opposite direction",
      explanation: "Drivers must anticipate oncoming traffic."
    },
    
    {
      question: "What dangers could arise if you want to turn right on a slippery road?",
      options: [
        "You may skid while braking",
        "Your headlights may become too bright",
        "The engine may stop unexpectedly",
        "Traffic lights may become difficult to see"
      ],
      answer: "You may skid while braking",
      explanation: "Slippery roads reduce tyre grip."
    },
    
    {
      question: "Where must you be prepared to encounter sudden fog?",
      options: [
        "Near rivers",
        "On roads in dry desert areas",
        "Near fuel stations only",
        "At controlled intersections"
      ],
      answer: "Near rivers",
      explanation: "Fog commonly forms near water sources."
    },
    
    {
      question: "Why can driving along unevenly lit streets be dangerous?",
      options: [
        "Badly lit vehicles are difficult to see",
        "Road signs may become larger",
        "Traffic lights may disappear suddenly",
        "Vehicles may automatically increase speed"
      ],
      answer: "Badly lit vehicles are difficult to see",
      explanation: "Poor lighting reduces visibility."
    },
    
    {
      question: "What should you do if visibility is reduced by fog?",
      options: [
        "Reduce speed",
        "Drive faster to leave the fog quickly",
        "Overtake frequently to avoid delays",
        "Use full beam headlights continuously"
      ],
      answer: "Reduce speed",
      explanation: "Drivers must adapt speed to visibility conditions."
    },
    
    {
      question: "What should you do when approaching a pedestrian crossing?",
      options: [
        "Be prepared to stop",
        "Accelerate to clear the crossing quickly",
        "Use the horn continuously",
        "Drive close behind the vehicle ahead"
      ],
      answer: "Be prepared to stop",
      explanation: "Pedestrians have priority at crossings."
    },
    
    {
      question: "What should you do before overtaking another vehicle?",
      options: [
        "Check mirrors and blind spots",
        "Accelerate immediately without checking",
        "Move into the opposite lane quickly",
        "Drive close behind the vehicle first"
      ],
      answer: "Check mirrors and blind spots",
      explanation: "Drivers must ensure overtaking can be completed safely."
    },
    
    {
      question: "What should you do when driving in heavy rain?",
      options: [
        "Increase following distance",
        "Drive faster before visibility worsens",
        "Use parking lights only",
        "Overtake slow vehicles quickly"
      ],
      answer: "Increase following distance",
      explanation: "Heavy rain increases stopping distance."
    },
    {
      question: "What is the safest attitude while driving?",
      options: [
        "Anticipating possible dangers",
        "Competing with other drivers",
        "Driving faster than surrounding traffic",
        "Ignoring mistakes made by other drivers"
      ],
      answer: "Anticipating possible dangers",
      explanation: "Defensive driving helps prevent accidents."
    },
    
    {
      question: "Why should you avoid driving too close to the vehicle ahead?",
      options: [
        "You may not stop in time if the vehicle ahead brakes suddenly",
        "It makes your vehicle use less fuel",
        "It helps you overtake more quickly",
        "It prevents vehicles behind from overtaking"
      ],
      answer: "You may not stop in time if the vehicle ahead brakes suddenly",
      explanation: "A safe following distance gives you time to react."
    },
    
    {
      question: "What should you do when another driver makes a mistake?",
      options: [
        "Remain calm and adjust your driving safely",
        "Drive closer to warn the driver",
        "Sound the horn continuously",
        "Overtake immediately"
      ],
      answer: "Remain calm and adjust your driving safely",
      explanation: "Defensive driving means allowing for other drivers’ mistakes."
    },
    
    {
      question: "Why should you check mirrors regularly?",
      options: [
        "To know what is happening behind and beside your vehicle",
        "To avoid using indicators",
        "To increase your speed safely",
        "To check whether your lights are bright"
      ],
      answer: "To know what is happening behind and beside your vehicle",
      explanation: "Mirrors help you stay aware of surrounding traffic."
    },
    
    {
      question: "What should you do before moving off?",
      options: [
        "Check mirrors, signal if necessary, and make sure it is safe",
        "Move off quickly before other vehicles arrive",
        "Use the horn and enter the road immediately",
        "Wait until traffic becomes completely empty"
      ],
      answer: "Check mirrors, signal if necessary, and make sure it is safe",
      explanation: "Drivers must make sure it is safe before moving off."
    },
    
    {
      question: "Why should you signal in good time?",
      options: [
        "To warn other road users of your intention",
        "To force other drivers to give way",
        "To increase your right of way",
        "To allow you to turn without checking mirrors"
      ],
      answer: "To warn other road users of your intention",
      explanation: "Signals help other road users understand what you intend to do."
    },
    
    {
      question: "What should you do if you are unsure whether it is safe to overtake?",
      options: [
        "Do not overtake",
        "Overtake quickly before the situation changes",
        "Drive closer to the vehicle ahead",
        "Sound the horn and move out"
      ],
      answer: "Do not overtake",
      explanation: "Only overtake when you are sure it is safe."
    },
    
    {
      question: "What should you do when approaching a junction?",
      options: [
        "Reduce speed and be prepared to give way",
        "Accelerate to pass through quickly",
        "Ignore vehicles from side roads",
        "Drive close to the vehicle ahead"
      ],
      answer: "Reduce speed and be prepared to give way",
      explanation: "Junctions require extra care because traffic may approach from different directions."
    },
    
    {
      question: "Why should you keep both hands on the steering wheel when possible?",
      options: [
        "To maintain better control of the vehicle",
        "To make the vehicle move faster",
        "To avoid using mirrors",
        "To reduce fuel consumption"
      ],
      answer: "To maintain better control of the vehicle",
      explanation: "Proper steering control helps you react safely."
    },
    
    {
      question: "What should you do if road conditions are poor?",
      options: [
        "Drive more slowly and carefully",
        "Drive at the normal speed limit",
        "Follow the vehicle ahead closely",
        "Overtake slow vehicles quickly"
      ],
      answer: "Drive more slowly and carefully",
      explanation: "Speed must be adjusted to road and weather conditions."
    },
    {
      question: "What should you do before reversing your vehicle?",
      options: [
        "Make sure the way behind is clear",
        "Reverse quickly before other vehicles approach",
        "Rely only on your mirrors",
        "Sound the horn continuously while reversing"
      ],
      answer: "Make sure the way behind is clear",
      explanation: "Drivers must check carefully before reversing."
    },
    
    {
      question: "Why is reversing considered dangerous?",
      options: [
        "The driver has limited visibility behind the vehicle",
        "Vehicles automatically move faster in reverse gear",
        "Traffic lights are difficult to see while reversing",
        "Tyres lose grip when reversing slowly"
      ],
      answer: "The driver has limited visibility behind the vehicle",
      explanation: "Reversing requires extra care because visibility is reduced."
    },
    
    {
      question: "What should you do if pedestrians are near your reversing path?",
      options: [
        "Wait until they have moved away",
        "Reverse slowly towards them",
        "Use the horn and continue reversing",
        "Accelerate quickly to finish reversing"
      ],
      answer: "Wait until they have moved away",
      explanation: "Pedestrian safety must always come first."
    },
    
    {
      question: "Why should you avoid harsh braking whenever possible?",
      options: [
        "It may cause skidding or loss of control",
        "It improves tyre grip on wet roads",
        "It helps reduce stopping distance automatically",
        "It increases engine performance"
      ],
      answer: "It may cause skidding or loss of control",
      explanation: "Harsh braking can make the vehicle unstable."
    },
    
    {
      question: "What should you do when driving behind large vehicles?",
      options: [
        "Keep a safe following distance",
        "Drive closely to improve visibility ahead",
        "Overtake immediately at every opportunity",
        "Remain in the blind spot of the vehicle"
      ],
      answer: "Keep a safe following distance",
      explanation: "Large vehicles block visibility and require greater stopping distance."
    },
    
    {
      question: "Why should drivers avoid distractions while driving?",
      options: [
        "Distractions reduce concentration and reaction time",
        "Distractions improve alertness during long journeys",
        "Distractions help drivers remain relaxed",
        "Distractions reduce fuel consumption"
      ],
      answer: "Distractions reduce concentration and reaction time",
      explanation: "Drivers must remain fully focused on the road."
    },
    
    {
      question: "What should you do when approaching children near the road?",
      options: [
        "Reduce speed and be prepared to stop",
        "Maintain speed to avoid delaying traffic",
        "Sound the horn continuously",
        "Drive closely behind other vehicles"
      ],
      answer: "Reduce speed and be prepared to stop",
      explanation: "Children may act unpredictably near roads."
    },
    
    {
      question: "Why should drivers avoid aggressive driving?",
      options: [
        "Aggressive driving increases accident risk",
        "Aggressive driving improves concentration",
        "Aggressive driving reduces stopping distance",
        "Aggressive driving helps traffic move faster safely"
      ],
      answer: "Aggressive driving increases accident risk",
      explanation: "Aggressive behaviour leads to dangerous situations."
    },
    
    {
      question: "What should you do if another driver overtakes dangerously?",
      options: [
        "Remain calm and maintain safe control",
        "Accelerate to stop the driver overtaking",
        "Move towards the overtaking vehicle",
        "Sound the horn continuously in anger"
      ],
      answer: "Remain calm and maintain safe control",
      explanation: "Drivers should stay calm and avoid creating more danger."
    },
    
    {
      question: "What should you do before opening a vehicle door into traffic?",
      options: [
        "Check carefully for approaching road users",
        "Open the door quickly before vehicles arrive",
        "Rely only on passengers to check",
        "Open slightly and step into the road"
      ],
      answer: "Check carefully for approaching road users",
      explanation: "Drivers and passengers must avoid causing danger to others."
    },
    {
      question: "What should you do when approaching a railway crossing?",
      options: [
        "Reduce speed and be prepared to stop",
        "Accelerate to cross before the train arrives",
        "Stop only if other vehicles stop first",
        "Drive around closed barriers if no train is visible"
      ],
      answer: "Reduce speed and be prepared to stop",
      explanation: "Drivers must approach railway crossings carefully."
    },
    
    {
      question: "What should you do if warning lights flash at a railway crossing?",
      options: [
        "Stop and wait until it is safe to proceed",
        "Cross quickly before the barriers close",
        "Drive around the barriers carefully",
        "Continue if no train is visible"
      ],
      answer: "Stop and wait until it is safe to proceed",
      explanation: "Flashing lights warn that a train is approaching."
    },
    
    {
      question: "Why must you never stop on a railway crossing?",
      options: [
        "A train cannot stop quickly",
        "The crossing surface may damage tyres",
        "Road markings become difficult to see",
        "Vehicles behind may overtake dangerously"
      ],
      answer: "A train cannot stop quickly",
      explanation: "Trains require a very long distance to stop safely."
    },
    
    {
      question: "What should you do if traffic queues ahead at a railway crossing?",
      options: [
        "Wait before entering the crossing",
        "Drive onto the crossing slowly",
        "Use the horn to move traffic ahead",
        "Follow the vehicle ahead closely"
      ],
      answer: "Wait before entering the crossing",
      explanation: "Drivers must ensure there is enough space beyond the crossing."
    },
    
    {
      question: "Why should extra care be taken near schools?",
      options: [
        "Children may cross unexpectedly",
        "Road signs are usually missing",
        "Vehicles travel faster near schools",
        "Traffic lights change more often"
      ],
      answer: "Children may cross unexpectedly",
      explanation: "Children may behave unpredictably near roads."
    },
    
    {
      question: "What should you do when driving near cyclists?",
      options: [
        "Give them enough space",
        "Drive closely to overtake quickly",
        "Use the horn continuously",
        "Force them to move off the road"
      ],
      answer: "Give them enough space",
      explanation: "Cyclists are vulnerable road users."
    },
    
    {
      question: "Why should you avoid driving through deep water at speed?",
      options: [
        "You may lose control of the vehicle",
        "It improves tyre grip unexpectedly",
        "The engine automatically accelerates",
        "Braking distance becomes shorter"
      ],
      answer: "You may lose control of the vehicle",
      explanation: "Water can reduce tyre contact with the road."
    },
    
    {
      question: "What should you do if your headlights dazzle an approaching driver?",
      options: [
        "Dip your headlights",
        "Use full beam continuously",
        "Accelerate to pass quickly",
        "Drive in the centre of the road"
      ],
      answer: "Dip your headlights",
      explanation: "Dipped headlights reduce glare for other drivers."
    },
    
    {
      question: "What should you do when being overtaken?",
      options: [
        "Maintain your speed and allow the vehicle to pass",
        "Accelerate to prevent overtaking",
        "Move towards the overtaking vehicle",
        "Brake suddenly during the manoeuvre"
      ],
      answer: "Maintain your speed and allow the vehicle to pass",
      explanation: "Drivers should help overtaking vehicles pass safely."
    },
    
    {
      question: "Why should loads on vehicles be secured properly?",
      options: [
        "Loose loads may fall and create danger",
        "It improves fuel consumption greatly",
        "It increases tyre pressure automatically",
        "It allows higher driving speeds safely"
      ],
      answer: "Loose loads may fall and create danger",
      explanation: "Unsecured loads can cause serious accidents."
    },
    {
      question: "What should you do if your vehicle starts to skid?",
      options: [
        "Remain calm and steer carefully",
        "Brake as hard as possible immediately",
        "Accelerate sharply through the skid",
        "Turn the steering wheel suddenly"
      ],
      answer: "Remain calm and steer carefully",
      explanation: "Sudden movements can worsen a skid."
    },
    
    {
      question: "Why is it dangerous to drive with defective brakes?",
      options: [
        "The vehicle may not stop safely",
        "The engine may use less fuel",
        "The steering becomes lighter",
        "The tyres gain extra grip"
      ],
      answer: "The vehicle may not stop safely",
      explanation: "Faulty brakes increase stopping distance and accident risk."
    },
    
    {
      question: "What should you do if an animal suddenly runs into the road?",
      options: [
        "Reduce speed and try to avoid danger safely",
        "Accelerate before reaching the animal",
        "Close your eyes and brake suddenly",
        "Swerve sharply without checking traffic"
      ],
      answer: "Reduce speed and try to avoid danger safely",
      explanation: "Drivers should remain controlled and avoid sudden dangerous movements."
    },
    
    {
      question: "Why should drivers avoid overtaking near bends?",
      options: [
        "Visibility of oncoming traffic is limited",
        "Road signs are difficult to read",
        "Vehicles automatically lose power",
        "Traffic lights are usually hidden"
      ],
      answer: "Visibility of oncoming traffic is limited",
      explanation: "Drivers may not see approaching vehicles in time."
    },
    
    {
      question: "What should you do if you miss your exit on the highway?",
      options: [
        "Continue to the next exit",
        "Reverse carefully on the shoulder",
        "Turn around through the median",
        "Stop immediately and wait"
      ],
      answer: "Continue to the next exit",
      explanation: "Reversing or turning around on highways is extremely dangerous."
    },
    
    {
      question: "Why should you keep your windscreen clean?",
      options: [
        "To maintain clear visibility",
        "To improve fuel efficiency",
        "To reduce tyre wear",
        "To increase engine power"
      ],
      answer: "To maintain clear visibility",
      explanation: "A dirty windscreen can reduce visibility and increase danger."
    },
    
    {
      question: "What should you do before starting a long journey?",
      options: [
        "Check that the vehicle is roadworthy",
        "Drive immediately to save time",
        "Ignore warning lights if the car still moves",
        "Increase tyre pressure above normal"
      ],
      answer: "Check that the vehicle is roadworthy",
      explanation: "Drivers should ensure the vehicle is safe before travelling."
    },
    
    {
      question: "Why is driving while angry dangerous?",
      options: [
        "Anger affects judgement and concentration",
        "Anger improves reaction time",
        "Anger helps drivers remain alert longer",
        "Anger reduces stopping distance"
      ],
      answer: "Anger affects judgement and concentration",
      explanation: "Strong emotions can lead to risky decisions."
    },
    
    {
      question: "What should you do if another driver behaves aggressively?",
      options: [
        "Remain calm and avoid confrontation",
        "Compete with the driver",
        "Block the driver from overtaking",
        "Use the horn continuously"
      ],
      answer: "Remain calm and avoid confrontation",
      explanation: "Drivers should avoid escalating dangerous situations."
    },
    
    {
      question: "Why should you obey speed limits even on empty roads?",
      options: [
        "Unexpected hazards may still appear",
        "Vehicles use more fuel at low speed",
        "Road signs only apply during heavy traffic",
        "Stopping distance becomes shorter at high speed"
      ],
      answer: "Unexpected hazards may still appear",
      explanation: "Speed limits are designed for safety under different conditions."
    },
    {
      question: "Who has priority at an uncontrolled junction?",
      options: [
        "Traffic approaching from the right",
        "Vehicles travelling faster",
        "Larger vehicles only",
        "Vehicles using headlights"
      ],
      answer: "Traffic approaching from the right",
      explanation: "Drivers must give way according to right-of-way rules."
    },
    
    {
      question: "What should you do before parking your vehicle on a slope?",
      options: [
        "Secure the vehicle properly against rolling",
        "Leave the engine running",
        "Park facing oncoming traffic",
        "Switch on full beam headlights"
      ],
      answer: "Secure the vehicle properly against rolling",
      explanation: "A parked vehicle must not move unexpectedly."
    },
    
    {
      question: "What does a flashing amber traffic light mean?",
      options: [
        "Proceed carefully",
        "Stop immediately",
        "Road closed ahead",
        "You have automatic priority"
      ],
      answer: "Proceed carefully",
      explanation: "Drivers must continue carefully and watch for danger."
    },
    
    {
      question: "Why should lane discipline be maintained?",
      options: [
        "To keep traffic flowing safely",
        "To allow faster overtaking everywhere",
        "To reduce the need for mirrors",
        "To increase road speed limits"
      ],
      answer: "To keep traffic flowing safely",
      explanation: "Correct lane use reduces accidents and confusion."
    },
    
    {
      question: "What should you do before overtaking a cyclist?",
      options: [
        "Make sure there is enough safe space",
        "Drive closely to warn the cyclist",
        "Sound the horn continuously",
        "Force the cyclist off the road"
      ],
      answer: "Make sure there is enough safe space",
      explanation: "Cyclists require enough room for safety."
    },
    
    {
      question: "Why is correct tyre pressure important?",
      options: [
        "It improves vehicle control and braking",
        "It allows unlimited highway speed",
        "It removes the need for servicing",
        "It prevents the use of seat belts"
      ],
      answer: "It improves vehicle control and braking",
      explanation: "Incorrect tyre pressure affects handling and stopping."
    },
    
    {
      question: "What should you do if your headlights fail at night?",
      options: [
        "Stop where safe and repair the fault",
        "Continue driving slowly without lights",
        "Drive behind another vehicle closely",
        "Use hazard lights only and continue"
      ],
      answer: "Stop where safe and repair the fault",
      explanation: "Driving without proper lights is dangerous."
    },
    
    {
      question: "What should you do when approaching road works?",
      options: [
        "Reduce speed and obey temporary signs",
        "Accelerate to pass quickly",
        "Ignore temporary road markings",
        "Drive around barriers if possible"
      ],
      answer: "Reduce speed and obey temporary signs",
      explanation: "Road works often create temporary hazards."
    },
    
    {
      question: "Why should drivers avoid stopping in tunnels?",
      options: [
        "Stopping may create serious danger for traffic behind",
        "Tyres lose grip inside tunnels",
        "Vehicles consume more fuel in tunnels",
        "Road signs cannot be seen inside tunnels"
      ],
      answer: "Stopping may create serious danger for traffic behind",
      explanation: "Tunnels provide limited space and visibility."
    },
    
    {
      question: "What should you do if an oncoming vehicle uses full beam headlights at night?",
      options: [
        "Avoid looking directly at the headlights",
        "Switch on your own full beam headlights",
        "Accelerate to pass quickly",
        "Stop immediately in your lane"
      ],
      answer: "Avoid looking directly at the headlights",
      explanation: "Looking directly at bright lights can reduce visibility."
    },
    
    {
      question: "Why should heavy loads be distributed properly in a vehicle?",
      options: [
        "To maintain vehicle stability",
        "To increase maximum speed",
        "To reduce the need for mirrors",
        "To improve traffic flow"
      ],
      answer: "To maintain vehicle stability",
      explanation: "Poorly distributed loads affect control."
    },
    
    {
      question: "What should you do if traffic lights are not working?",
      options: [
        "Proceed carefully and follow right-of-way rules",
        "Drive through quickly before traffic builds up",
        "Ignore all other vehicles",
        "Assume you automatically have priority"
      ],
      answer: "Proceed carefully and follow right-of-way rules",
      explanation: "Drivers must use caution when signals fail."
    },
    
    {
      question: "Why should drivers avoid parking near junctions?",
      options: [
        "Parked vehicles may obstruct visibility",
        "Parking near junctions improves traffic flow",
        "Vehicles near junctions are easier to overtake",
        "Road markings become clearer near parked cars"
      ],
      answer: "Parked vehicles may obstruct visibility",
      explanation: "Visibility at junctions must remain clear."
    },
    
    {
      question: "What should you do when approaching a sharp downhill slope?",
      options: [
        "Reduce speed and select a suitable gear",
        "Switch off the engine to save fuel",
        "Drive in neutral to roll freely",
        "Accelerate before reaching the slope"
      ],
      answer: "Reduce speed and select a suitable gear",
      explanation: "Drivers must maintain control on downhill roads."
    },
    
    {
      question: "Why should mirrors be adjusted correctly before driving?",
      options: [
        "To improve awareness of surrounding traffic",
        "To reduce fuel consumption",
        "To increase acceleration",
        "To improve tyre grip"
      ],
      answer: "To improve awareness of surrounding traffic",
      explanation: "Correct mirror adjustment improves visibility around the vehicle."
    },
    {
      question: "What should you do if a tyre bursts while driving?",
      options: [
        "Hold the steering wheel firmly and slow down gradually",
        "Brake as hard as possible immediately",
        "Turn sharply towards the side of the road",
        "Accelerate quickly to regain control"
      ],
      answer: "Hold the steering wheel firmly and slow down gradually",
      explanation: "Sudden braking or steering can cause loss of control."
    },
    
    {
      question: "Why should you avoid driving in another driver's blind spot?",
      options: [
        "The other driver may not see your vehicle",
        "Your headlights become less effective",
        "It increases tyre wear",
        "It reduces fuel efficiency"
      ],
      answer: "The other driver may not see your vehicle",
      explanation: "Blind spots prevent drivers from seeing nearby vehicles."
    },
    
    {
      question: "What should you do before entering a roundabout?",
      options: [
        "Give way to traffic already in the roundabout",
        "Enter quickly before other vehicles arrive",
        "Stop in the middle of the roundabout",
        "Use full beam headlights"
      ],
      answer: "Give way to traffic already in the roundabout",
      explanation: "Vehicles already inside the roundabout have priority."
    },
    
    {
      question: "Why is using a mobile phone while driving dangerous?",
      options: [
        "It distracts the driver's attention from the road",
        "It improves reaction time unnecessarily",
        "It increases tyre pressure",
        "It affects fuel consumption"
      ],
      answer: "It distracts the driver's attention from the road",
      explanation: "Drivers must remain fully focused while driving."
    },
    
    {
      question: "What should you do if you become dazzled by sunlight?",
      options: [
        "Reduce speed and ensure you can still see clearly",
        "Accelerate before visibility becomes worse",
        "Close one eye while driving",
        "Drive closer to the vehicle ahead"
      ],
      answer: "Reduce speed and ensure you can still see clearly",
      explanation: "Reduced visibility requires slower driving."
    },
    
    {
      question: "Why should passengers avoid distracting the driver?",
      options: [
        "Distractions may cause accidents",
        "Drivers become less experienced",
        "It increases fuel usage",
        "It improves overtaking speed"
      ],
      answer: "Distractions may cause accidents",
      explanation: "Drivers must concentrate fully on the road."
    },
    
    {
      question: "What should you do before towing a trailer?",
      options: [
        "Check that the trailer is securely attached",
        "Increase speed limits automatically",
        "Reduce tyre pressure completely",
        "Switch off brake lights"
      ],
      answer: "Check that the trailer is securely attached",
      explanation: "An insecure trailer creates serious danger."
    },
    
    {
      question: "Why should you avoid driving through flood water if possible?",
      options: [
        "The vehicle may lose traction or stall",
        "Road signs become easier to miss",
        "The engine automatically accelerates",
        "Tyres become permanently harder"
      ],
      answer: "The vehicle may lose traction or stall",
      explanation: "Flood water can affect braking and engine performance."
    },
    
    {
      question: "What should you do if your vehicle begins to aquaplane?",
      options: [
        "Ease off the accelerator and steer gently",
        "Brake heavily immediately",
        "Accelerate through the water",
        "Turn the steering wheel sharply"
      ],
      answer: "Ease off the accelerator and steer gently",
      explanation: "Sudden braking may worsen loss of control."
    },
    
    {
      question: "Why should you check brake lights regularly?",
      options: [
        "Other drivers need to know when you are slowing down",
        "Brake lights improve fuel efficiency",
        "Brake lights increase tyre grip",
        "Brake lights reduce engine temperature"
      ],
      answer: "Other drivers need to know when you are slowing down",
      explanation: "Brake lights warn following traffic."
    },
    
    {
      question: "What should you do if an accident has just occurred ahead?",
      options: [
        "Slow down and be prepared to stop safely",
        "Accelerate to pass quickly",
        "Ignore the situation if traffic still moves",
        "Drive onto the shoulder immediately"
      ],
      answer: "Slow down and be prepared to stop safely",
      explanation: "Accidents create unexpected hazards."
    },
    
    {
      question: "Why is it important to obey road markings?",
      options: [
        "They help organize and control traffic safely",
        "They improve engine performance",
        "They reduce tyre pressure",
        "They increase speed limits"
      ],
      answer: "They help organize and control traffic safely",
      explanation: "Road markings guide drivers and improve safety."
    },
    
    {
      question: "What should you do before driving away after parking?",
      options: [
        "Check mirrors and blind spots carefully",
        "Move off quickly before traffic approaches",
        "Use the horn continuously",
        "Accelerate sharply into traffic"
      ],
      answer: "Check mirrors and blind spots carefully",
      explanation: "Drivers must ensure it is safe before moving away."
    },
    
    {
      question: "Why should drivers avoid unnecessary lane changes?",
      options: [
        "Frequent lane changes increase accident risk",
        "Lane changes improve stopping distance",
        "Lane changes increase tyre life",
        "Lane changes improve visibility"
      ],
      answer: "Frequent lane changes increase accident risk",
      explanation: "Unnecessary manoeuvres can confuse other drivers."
    },
    
    {
      question: "What should you do when driving in strong winds?",
      options: [
        "Hold the steering wheel firmly and reduce speed",
        "Drive faster for better stability",
        "Follow large vehicles closely",
        "Use full beam headlights continuously"
      ],
     answer: "Hold the steering wheel firmly and reduce speed",
      explanation: "Strong winds may affect vehicle control."
    },
    {
      question: "What should you do if smoke starts coming from your vehicle while driving?",
      options: [
        "Stop in a safe place and switch off the engine",
        "Continue driving until the next fuel station",
        "Increase speed to cool the engine",
        "Open all windows and continue driving"
      ],
      answer: "Stop in a safe place and switch off the engine",
      explanation: "Smoke may indicate a serious mechanical problem or fire risk."
    },
    
    {
      question: "Why should you avoid coasting downhill in neutral gear?",
      options: [
        "You have less control of the vehicle",
        "It improves braking too much",
        "It increases tyre pressure",
        "It reduces steering movement"
      ],
      answer: "You have less control of the vehicle",
      explanation: "Proper gear selection helps maintain control downhill."
    },
    
    {
      question: "What should you do if you hear a siren from an emergency vehicle?",
      options: [
        "Give way as soon as it is safe",
        "Maintain your position and speed",
        "Accelerate before the vehicle arrives",
        "Stop in the middle of the road"
      ],
      answer: "Give way as soon as it is safe",
      explanation: "Emergency vehicles must be allowed to pass quickly and safely."
    },
    
    {
      question: "Why should drivers keep a safe following distance at night?",
      options: [
        "Visibility and reaction time are reduced",
        "Vehicles move slower at night",
        "Road signs become brighter",
        "Tyres lose pressure at night"
      ],
      answer: "Visibility and reaction time are reduced",
      explanation: "Night driving requires extra caution and stopping distance."
    },
    
    {
      question: "What should you do if your windscreen becomes misted up?",
      options: [
        "Use ventilation or demisters to clear it",
        "Continue driving slowly without visibility",
        "Open only one window slightly",
        "Use full beam headlights"
      ],
      answer: "Use ventilation or demisters to clear it",
      explanation: "Drivers must maintain clear visibility at all times."
    },
    
    {
      question: "Why is it dangerous to drive with overloaded vehicles?",
      options: [
        "Overloading affects braking and stability",
        "Overloading improves acceleration",
        "Overloading improves steering control",
        "Overloading reduces tyre wear"
      ],
      answer: "Overloading affects braking and stability",
      explanation: "Too much weight makes the vehicle harder to control safely."
    },
    
    {
      question: "What should you do when approaching a bus stopped at a bus stop?",
      options: [
        "Proceed carefully and watch for pedestrians",
        "Accelerate before passengers cross",
        "Overtake immediately without checking",
        "Drive very close to the bus"
      ],
      answer: "Proceed carefully and watch for pedestrians",
      explanation: "Passengers may cross the road unexpectedly."
    },
    
    {
      question: "Why should you avoid sudden steering movements?",
      options: [
        "Sudden steering may cause loss of control",
        "Sudden steering improves tyre grip",
        "Sudden steering reduces stopping distance",
        "Sudden steering increases visibility"
      ],
      answer: "Sudden steering may cause loss of control",
      explanation: "Smooth steering keeps the vehicle stable."
    },
    
    {
      question: "What should you do if traffic ahead suddenly slows down?",
      options: [
        "Reduce speed smoothly and maintain distance",
        "Accelerate to pass the traffic quickly",
        "Drive onto the shoulder immediately",
        "Sound the horn continuously"
      ],
      answer: "Reduce speed smoothly and maintain distance",
      explanation: "Drivers should react calmly and safely to changing traffic conditions."
    },
    
    {
      question: "Why should drivers use indicators correctly?",
      options: [
        "Indicators inform others about intended movements",
        "Indicators improve fuel consumption",
        "Indicators increase braking ability",
        "Indicators replace the need for mirrors"
      ],
      answer: "Indicators inform others about intended movements",
      explanation: "Correct signalling improves communication between road users."
    },
    
    {
      question: "What should you do if you are feeling unwell before driving?",
      options: [
        "Avoid driving if your condition may affect safety",
        "Drive only short distances quickly",
        "Drink coffee and continue driving",
        "Drive faster to finish early"
      ],
      answer: "Avoid driving if your condition may affect safety",
      explanation: "Drivers must be physically fit to drive safely."
    },
    
    {
      question: "Why should drivers scan far ahead while driving?",
      options: [
        "To identify possible hazards early",
        "To avoid checking mirrors",
        "To increase overtaking speed",
        "To reduce tyre wear"
      ],
      answer: "To identify possible hazards early",
      explanation: "Looking ahead gives drivers more time to react."
    },
    
    {
      question: "What should you do when approaching the crest of a hill?",
      options: [
        "Reduce speed and be prepared for hidden hazards",
        "Overtake immediately before reaching the top",
        "Accelerate hard over the crest",
        "Drive in the centre of the road"
      ],
      answer: "Reduce speed and be prepared for hidden hazards",
      explanation: "Visibility beyond the hill may be limited."
    },
    
    {
      question: "Why should you avoid driving through large puddles at speed?",
      options: [
        "Water may affect braking and steering",
        "Puddles improve tyre grip",
        "The engine becomes more powerful",
        "Road signs become difficult to see"
      ],
      answer: "Water may affect braking and steering",
      explanation: "Water reduces traction and vehicle control."
    },
    
    {
      question: "What should you do if your brakes become wet after driving through water?",
      options: [
        "Test them carefully while driving slowly",
        "Accelerate immediately to dry them",
        "Ignore the problem until parking",
        "Switch off the engine briefly"
      ],
      answer: "Test them carefully while driving slowly",
      explanation: "Wet brakes may not work effectively until dried."
    },
    {
      question: "What should you do before entering a one-way street?",
      options: [
        "Check the direction of traffic flow carefully",
        "Drive against traffic if the road is clear",
        "Use full beam headlights",
        "Stop in the middle of the entrance"
      ],
      answer: "Check the direction of traffic flow carefully",
      explanation: "Drivers must ensure they enter one-way streets correctly."
    },
    
    {
      question: "Why should you avoid parking on sharp bends?",
      options: [
        "Parked vehicles may not be visible to approaching traffic",
        "Vehicles consume more fuel on bends",
        "Tyres lose pressure on curved roads",
        "Road signs become difficult to read"
      ],
      answer: "Parked vehicles may not be visible to approaching traffic",
      explanation: "Parking on bends creates visibility dangers."
    },
    
    {
      question: "What should you do if your accelerator sticks while driving?",
      options: [
        "Keep control of the vehicle and switch off the engine if necessary",
        "Accelerate harder to release it",
        "Pump the brakes repeatedly at high speed",
        "Turn sharply off the road immediately"
      ],
      answer: "Keep control of the vehicle and switch off the engine if necessary",
      explanation: "Drivers should remain calm and maintain control."
    },
    
    {
      question: "Why should drivers avoid tailgating?",
      options: [
        "There may not be enough distance to stop safely",
        "Tailgating improves visibility ahead",
        "Tailgating reduces fuel usage",
        "Tailgating improves overtaking opportunities"
      ],
      answer: "There may not be enough distance to stop safely",
      explanation: "Safe following distance allows proper reaction time."
    },
    
    {
      question: "What should you do when approaching livestock on the road?",
      options: [
        "Slow down and proceed carefully",
        "Use the horn continuously to scatter them",
        "Accelerate before reaching them",
        "Drive closely behind other vehicles"
      ],
      answer: "Slow down and proceed carefully",
      explanation: "Animals may move unpredictably."
    },
    
    {
      question: "Why should you avoid overtaking near pedestrian crossings?",
      options: [
        "Pedestrians may be hidden by other vehicles",
        "Traffic lights become difficult to see",
        "Road markings disappear near crossings",
        "Vehicles automatically slow down there"
      ],
      answer: "Pedestrians may be hidden by other vehicles",
      explanation: "Overtaking near crossings increases danger to pedestrians."
    },
    
    {
      question: "What should you do if another vehicle is overtaking you?",
      options: [
        "Maintain a steady speed",
        "Accelerate to prevent the overtaking",
        "Move towards the overtaking vehicle",
        "Brake suddenly during the manoeuvre"
      ],
      answer: "Maintain a steady speed",
      explanation: "Drivers should help ensure overtaking can be completed safely."
    },
    
    {
      question: "Why should drivers avoid unnecessary use of the horn?",
      options: [
        "It may distract or alarm other road users",
        "It improves braking performance",
        "It increases fuel consumption greatly",
        "It reduces tyre grip"
      ],
      answer: "It may distract or alarm other road users",
      explanation: "The horn should only be used when necessary."
    },
    
    {
      question: "What should you do if visibility becomes extremely poor?",
      options: [
        "Reduce speed and stop if necessary",
        "Continue at normal speed carefully",
        "Accelerate to leave the area quickly",
        "Drive closely behind another vehicle"
      ],
      answer: "Reduce speed and stop if necessary",
      explanation: "Drivers must adapt to dangerous visibility conditions."
    },
    
    {
      question: "Why should vehicles be serviced regularly?",
      options: [
        "To maintain safe mechanical condition",
        "To increase legal speed limits",
        "To reduce the need for seat belts",
        "To improve road markings visibility"
      ],
      answer: "To maintain safe mechanical condition",
      explanation: "Regular servicing helps prevent dangerous defects."
    },
    
    {
      question: "What should you do when approaching a dip in the road?",
      options: [
        "Reduce speed and expect hidden hazards",
        "Accelerate to pass quickly",
        "Overtake immediately before entering",
        "Drive close to the centre line"
      ],
      answer: "Reduce speed and expect hidden hazards",
      explanation: "Visibility and road conditions may change suddenly."
    },
    
    {
      question: "Why should drivers avoid fatigue during long journeys?",
      options: [
        "Fatigue reduces concentration and reaction time",
        "Fatigue improves confidence unnecessarily",
        "Fatigue increases tyre wear only",
        "Fatigue improves night vision"
      ],
      answer: "Fatigue reduces concentration and reaction time",
      explanation: "Tired drivers are more likely to make mistakes."
    },
    
    {
      question: "What should you do before crossing an intersection?",
      options: [
        "Check carefully for traffic from all directions",
        "Accelerate through before other vehicles move",
        "Ignore vehicles approaching slowly",
        "Follow the vehicle ahead closely"
      ],
      answer: "Check carefully for traffic from all directions",
      explanation: "Drivers must ensure the intersection is clear and safe."
    },
    
    {
      question: "Why should you avoid driving with damaged tyres?",
      options: [
        "Damaged tyres may burst or lose grip",
        "Damaged tyres improve braking unexpectedly",
        "Damaged tyres increase steering accuracy",
        "Damaged tyres reduce fuel consumption"
      ],
      answer: "Damaged tyres may burst or lose grip",
      explanation: "Tyre defects create serious danger."
    },
    
    {
      question: "What should you do if you feel sleepy while driving?",
      options: [
        "Stop and rest before continuing",
        "Drive faster to finish the journey",
        "Open the windows and continue driving",
        "Follow another vehicle closely"
      ],
      answer: "Stop and rest before continuing",
      explanation: "Fatigue greatly reduces safe driving ability."
    },
  ];

  const roadSigns = [
      {
        name: "Stop Sign",
        image: "/images/regulatory/stop.png",
        meaning: "Drivers must come to a complete stop."
      },
    
      {
        name: "No Entry",
        image: "/images/regulatory/noentry.png",
        meaning: "Vehicles are not allowed to enter."
      },
    
      {
        name: "Give Way",
        image: "/images/regulatory/giveway.png",
        meaning: "Drivers must give priority to other traffic."
      },
    
      {
        name: "Speed Limit",
        image: "/images/regulatory/speedlimit.png",
        meaning: "Drivers must not exceed the displayed speed."
      },
    
      {
        name: "Pedestrian Crossing",
        image: "/images/warning/pedestriancrossingahead.png",
        meaning: "Watch for pedestrians crossing ahead."
      },
    
      {
        name: "Traffic Signals Ahead",
        image: "/images/warning/trafficsignalsahead.png",
        meaning: "Traffic lights are ahead."
      },
    
      {
        name: "Cattle Ahead",
        image: "/images/warning/cattleahead.png",
        meaning: "Animals may cross the road ahead."
      },
    
      {
        name: "Slippery Road",
        image: "/images/warning/slipperyroad.png",
        meaning: "Road may be slippery."
      },
    
      {
        name: "Roundabout",
        image: "/images/information/roundabout.png",
        meaning: "Prepare to enter a roundabout safely."
      },
    
      {
        name: "Parking",
        image: "/images/information/parking.png",
        meaning: "Parking area ahead."
      },
    
      {
        name: "Cyclists Only",
        image: "/images/information/cyclistsonly.png",
        meaning: "Lane or path for cyclists only."
      },
    
      {
        name: "Proceed Straight",
        image: "/images/information/proceedstraight.png",
        meaning: "Vehicles must continue straight ahead."
      }
  
  ];

  useEffect(() => {
    localStorage.setItem("completedTests", JSON.stringify(completedTests));
  }, [completedTests]);

  useEffect(() => {
    localStorage.setItem("passedTests", JSON.stringify(passedTests));
  }, [passedTests]);

  useEffect(() => {
    localStorage.setItem("darkMode", JSON.stringify(darkMode));
  }, [darkMode]);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 4000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!testStarted || finished || page !== "practice") return;

    if (testTimeLeft <= 0) {
      finishTest();
      return;
    }

    const timer = setTimeout(() => {
      setTestTimeLeft(testTimeLeft - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [testTimeLeft, testStarted, finished, page]);

  function shuffleQuestions(array) {
    return [...array]
      .sort(() => Math.random() - 0.5)
      .map((q) => ({
        ...q,
        options: [...q.options].sort(() => Math.random() - 0.5)
      }));
  }

  const [quizQuestions, setQuizQuestions] = useState([]);

  function getQuestionsForTest(testNumber) {
    const startIndex = (testNumber - 1) * 30;
    const endIndex = startIndex + 30;
  
    return questions.slice(startIndex, endIndex);
  }
  function startTest(testNumber = 1) {
    const testQuestions = getQuestionsForTest(testNumber);
  
    if (testQuestions.length < 30) {
      alert("This test does not have enough questions yet. Add more questions first.");
      return;
    }
  
    setSelectedTest(testNumber);
  
    setQuizQuestions(
      [...testQuestions]
        .sort(() => Math.random() - 0.5)
        .map((q) => ({
          ...q,
          options: [...q.options].sort(() => Math.random() - 0.5),
        }))
    );
  
    setCurrent(0);
    setSelected("");
    setScore(0);
    setFinished(false);
    setAnsweredQuestions([]);
    setShowAnswers(false);
    setTestTimeLeft(30 * 60);
    setTestStarted(true);
    setPage("practice");
  }

  function chooseAnswer(option) {
    if (selected !== "") return;

    setSelected(option);

    const q = quizQuestions[current];

    setAnsweredQuestions([
      ...answeredQuestions,
      {
        question: q.question,
        selected: option,
        correct: q.answer,
        explanation: q.explanation,
        isCorrect: option === q.answer
      }
    ]);

    if (option === q.answer) {
      setScore(score + 1);
    }
  }

  function nextQuestion() {
    if (current + 1 < quizQuestions.length) {
      setCurrent(current + 1);
      setSelected("");
    }
  }

  function finishTest() {
    setFinished(true);

    const finalScore = score;

    setCompletedTests([
      ...completedTests,
      {
        test: selectedTest,
        score: finalScore,
        total: quizQuestions.length
      }
    ]);

    if (finalScore >= passMark) {
      setPassedTests([...passedTests, selectedTest]);
    }
  }

  if (loading) {
    return (
      <div className="splashScreen">
        <div className="splashGlow"></div>
        <h1 className="splashTitle">PASS THEORY BW</h1>
        <p className="splashText">Botswana Driving Theory App</p>
        <div className="loader"></div>
      </div>
    );
  }

  return (
    <div className={darkMode ? "app darkMode" : "app"}>
      {showMenu && (
        <>
          <div className="overlay" onClick={() => setShowMenu(false)}></div>

          <div className="sideMenu">
            <button onClick={() => { setPage("home"); setShowMenu(false); }}>Home</button>
            <button onClick={() => { setPage("settings"); setShowMenu(false); }}>Settings</button>
            <button
              onClick={() => {
                localStorage.clear();
                setCompletedTests([]);
                setPassedTests([]);
                setShowMenu(false);
              }}
            >
              Reset Progress
            </button>
          </div>
        </>
      )}

      {page === "home" && (
        <section>
          <div className="premiumHome">
            <div className="homeTop">
              <p className="brandMini">BW PASS THEORY BW</p>

              <button className="homeMenuBtn" onClick={() => setShowMenu(true)}>
                ☰
              </button>
            </div>

            <h1 className="premiumTitle">
              Master<br />
              Botswana<br />
              Driving Theory<br />
              The Smart Way
            </h1>

            <p className="premiumText">
              Practice real theory questions, road signs, and mock exams designed to help you pass with confidence.
            </p>

            <div className="premiumActions">
              <button className="menuCard" onClick={() => setPage("study")}>📚 Study</button>
              <button className="menuCard" onClick={() => setPage("home")}>🏠 Home</button>
              <button className="menuCard" onClick={() => setPage("signs")}>🚦 Road Signs</button>
              <button className="menuCard" onClick={() => setPage("mockList")}>📝 Mock Exam</button>
            </div>

            <button className="bigTestBtn" onClick={() => startTest(1)}>
              ▶ Test
            </button>
          </div>

          <div className="statsGrid">
            <div className="statCard">
              <h3>{completedTests.length}</h3>
              <p>Completed Tests</p>
            </div>

            <div className="statCard">
              <h3>{questions.length}</h3>
              <p>Questions</p>
            </div>

            <div className="statCard">
              <h3>3</h3>
              <p>Road Signs</p>
            </div>
          </div>
          
        </section>
      )}

      {page === "mockList" && (
        <section className="premiumHome">
          <h2>Mock Exams</h2>
          <p className="muted">Choose a test to write.</p>

          <div className="categoryGrid">
          {Array.from({
          length: Math.ceil(questions.length / 30)}, (_, index) => (
              <button
                key={index}
                className="testCard"
                onClick={() => {
                  setSelectedTest(index + 1);
                  setPage("mockIntro");
                }}
              >
                <span>Test {index + 1}</span>
              </button>
            ))}
          </div>
        </section>
      )}

      {page === "study" && (
        <section className="premiumHome">
          <h2>Study Notes</h2>
          <div className="notesBox">
            <p><b>Road signs:</b> They warn, guide, regulate and inform road users.</p>
            <p><b>Traffic lights:</b> Red means stop, amber means prepare to stop, green means proceed when safe.</p>
            <p><b>Safe driving:</b> Keep distance, check mirrors, signal early and avoid distractions.</p>
            <p><b>Alcohol:</b> Never drive after drinking because judgement and reaction time are reduced.</p>
          </div>
        </section>
      )}

      {page === "signs" && (
        <section className="premiumHome">
          <h2>Road Signs</h2>

          <div className="categoryGrid">
            {roadSigns.map((sign) => (
              <div key={sign.name} className="signCard">
                <img src={sign.image} alt={sign.name} className="signImage" />
                <h3>{sign.name}</h3>
                <p>{sign.meaning}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {page === "settings" && (
        <section className="premiumHome">
          <h2>Settings</h2>

          <div className="settingsItem">
            <h3>Dark Mode</h3>
            <label className="switch">
              <input
                type="checkbox"
                checked={darkMode}
                onChange={() => setDarkMode(!darkMode)}
              />
              <span className="slider"></span>
            </label>
          </div>

          <div className="settingsItem">
            <h3>About</h3>
            <p>PassTheory BW helps learners prepare for Botswana driving theory tests.</p>
          </div>
        </section>
        
      )}
      {page === "mockIntro" && (
  <section className="premiumHome center">

    <h2>Test {selectedTest}</h2>

    <div className="notesBox">
      <p><b>Questions:</b> 30</p>
      <p><b>Time:</b> 30 minutes</p>
      <p><b>Pass mark:</b> 26/30</p>
    </div>

    <div className="resultButtons">

      <button
        className="secondaryBtn"
        onClick={() => setPage("mockList")}
      >
        Go Back
      </button>

      <button
        className="secondaryBtn"
        onClick={() => startTest(selectedTest)}
      >
        Start
      </button>

    </div>

  </section>
)}

      {page === "practice" && quizQuestions.length > 0 && !finished && (
        <section className="premiumHome">
          <div className="quizTop">
            <span>Test {selectedTest}</span>
            <span>{current + 1}/{quizQuestions.length}</span>
          </div>

          <p className="timerText">
            Time Left: {Math.floor(testTimeLeft / 60)}:
            {(testTimeLeft % 60).toString().padStart(2, "0")}
          </p>

          <div className="progressOuter">
            <div
              className="progressInner"
              style={{ width: `${((current + 1) / quizQuestions.length) * 100}%` }}
            ></div>
          </div>

          <h2>{quizQuestions[current].question}</h2>

          {quizQuestions[current].options.map((option) => (
            <button
              key={option}
              className="optionButton"
              onClick={() => {
                chooseAnswer(option);

                if (current + 1 < quizQuestions.length) {
                  setTimeout(nextQuestion, 200);
                }
              }}
            >
              {option}
            </button>
          ))}

          {current + 1 === quizQuestions.length && selected && (
            <button className="primaryBtn" onClick={finishTest}>
              Done
            </button>
          )}
        </section>
      )}

      {page === "practice" && finished && (
        <section className="premiumHome center">
          <h2>Test Complete</h2>

          <p className="scoreText">
            {score}/{quizQuestions.length}
          </p>

          <div className={score >= passMark ? "resultBadge passBadge" : "resultBadge failBadge"}>
            {score >= passMark ? "PASS ✅" : "FAIL ❌"}
          </div>

          <button className="secondaryBtn" onClick={() => setShowAnswers(!showAnswers)}>
            {showAnswers ? "Hide Answers" : "Show All Answers"}
          </button>

          {showAnswers && (
            <div className="notesBox">
              <h3>Answer Review</h3>

              {answeredQuestions.map((item, index) => (
                <div key={index} className={item.isCorrect ? "correctBox" : "wrongBox"}>
                  <p><b>Question:</b> {item.question}</p>
                  <p><b>Your answer:</b> {item.selected}</p>
                  <p><b>Correct answer:</b> {item.correct}</p>
                  <p><b>Explanation:</b> {item.explanation}</p>
                </div>
              ))}
            </div>
          )}

          <div className="resultButtons">
            <button className="secondaryBtn doneBtn" onClick={() => setPage("home")}>
              Done
            </button>

            <button className="secondaryBtn tryAgainBtn" onClick={() => startTest(selectedTest)}>
              Try Again
            </button>
          </div>

          <p className="muted adviceText">
            {score >= passMark ? "Good work. You passed." : "Keep revising and try again."}
          </p>
        </section>
      )}
    </div>
  );
}
