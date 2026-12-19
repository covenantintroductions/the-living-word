// The commandments, instructions, warnings and teachings of Jesus. kind: c command, p prohibition, w warning, t teaching
// 'kind|instruction|references (parallels kept separately)'
const G={
'Love God':`
c|Love the Lord your God with all your heart, soul, mind and strength|Matt 22:37-38; Mark 12:29-30; Luke 10:27-28
c|Worship the Lord your God, and serve Him only|Matt 4:10; Luke 4:8
p|Do not test the Lord your God|Matt 4:7; Luke 4:12
c|Seek first God's Kingdom and His righteousness|Matt 6:33; Luke 12:31
p|Do not try to serve both God and wealth|Matt 6:24; Luke 16:13
c|Worship the Father in spirit and truth|John 4:21-24
c|Believe in God, and believe in me|John 14:1; 6:29; 12:36
c|Have faith in God|Mark 11:22-24
c|Give to God the things that are God's|Matt 22:21; Mark 12:17; Luke 20:25`,
'Love your neighbor':`
c|Love your neighbor as yourself|Matt 22:39; Mark 12:31; Luke 10:27-28
c|Love one another as I have loved you|John 13:34-35; 15:12; 15:17
c|Do to others what you would have them do to you|Matt 7:12; Luke 6:31
c|Love your enemies, and do good to those who hate you|Matt 5:44; Luke 6:27; 6:35
c|Bless those who curse you, and pray for those who mistreat you|Matt 5:44; Luke 6:28
p|Do not resist an evildoer. Turn the other cheek|Matt 5:38-42; Luke 6:29-30
c|Be merciful, as your Father is merciful|Luke 6:36; Matt 5:7
c|Go and show mercy, as the Samaritan did|Luke 10:36-37
c|Wash one another's feet|John 13:12-17
c|Honor your father and mother|Matt 15:3-6; 19:19; Mark 7:10-13; 10:19`,
'Heart and anger':`
p|Do not murder, and do not be angry without cause or speak contempt|Matt 5:21-22
c|Be reconciled to your brother before offering your gift|Matt 5:23-24
c|Settle with your adversary quickly|Matt 5:25-26; Luke 12:58-59
c|First clean the inside of the cup|Matt 23:25-26; Luke 11:39-41
t|What defiles comes out of the heart|Matt 15:17-20; Mark 7:20-23
w|You will give account for every idle word|Matt 12:33-37
c|Be at peace with one another|Mark 9:50
c|Learn from me, for I am gentle and humble in heart|Matt 11:28-30`,
'Purity, marriage and truth':`
p|Do not commit adultery, and do not look with lust|Matt 5:27-28
c|Cut off whatever causes you to stumble|Matt 5:29-30; 18:8-9; Mark 9:43-48
p|What God has joined, let no one separate|Matt 19:4-9; 5:31-32; Mark 10:6-12; Luke 16:18
p|Do not swear. Let your yes be yes and your no be no|Matt 5:33-37
p|Do not steal, and do not give false testimony|Matt 19:18; Mark 10:19; Luke 18:20
c|Sin no more|John 5:14; 8:11`,
'Forgiveness and judgment':`
c|Forgive, and you will be forgiven|Matt 6:14-15; Mark 11:25-26; Luke 6:37
c|Forgive your brother seventy times seven|Matt 18:21-22; Luke 17:3-4
w|The unforgiving servant is handed over|Matt 18:23-35
p|Do not judge, so that you will not be judged|Matt 7:1-2; Luke 6:37
c|First remove the beam from your own eye|Matt 7:3-5; Luke 6:41-42
c|Judge with righteous judgment, not by appearance|John 7:24
p|Do not condemn|Luke 6:37; John 8:10-11
c|If your brother sins, go to him privately, then with witnesses|Matt 18:15-17`,
'Prayer and fasting':`
c|Pray in secret, without empty repetition|Matt 6:5-8
c|Pray like this: Our Father in heaven|Matt 6:9-13; Luke 11:2-4
c|Ask, seek, knock|Matt 7:7-11; Luke 11:9-13
c|Ask in my name|John 14:13-14; 15:16; 16:23-24
c|Pray always, and do not give up|Luke 18:1-8
c|Pray that the Lord sends out laborers|Matt 9:37-38; Luke 10:2
c|Watch and pray, so that you do not enter into temptation|Matt 26:41; Mark 14:38; Luke 22:40; 22:46
c|When you fast, do not do it to be seen|Matt 6:16-18`,
'Wealth and giving':`
c|Store up treasure in heaven, not on earth|Matt 6:19-21; Luke 12:33-34
p|Do not be anxious about food, drink or clothing|Matt 6:25-34; Luke 12:22-30
c|Beware of covetousness|Luke 12:15-21
c|Give in secret, not to be praised|Matt 6:1-4
c|Give, and it will be given to you|Luke 6:38; Matt 5:42
c|Sell what you have and give to those in need|Luke 12:33; Matt 19:21; Mark 10:21; Luke 18:22
c|Lend, expecting nothing back|Luke 6:34-35
c|Invite the poor, the maimed, the lame and the blind|Luke 14:12-14
w|As you did it to the least of these, you did it to me|Matt 25:31-46
w|It is hard for the rich to enter the Kingdom|Matt 19:23-24; Mark 10:23-25; Luke 18:24-25`,
'Repent, believe and enter':`
c|Repent, for the Kingdom is near|Matt 4:17; Mark 1:15
w|Unless you repent, you will all perish|Luke 13:1-5
c|You must be born anew, of water and Spirit|John 3:3-7
c|Enter by the narrow gate|Matt 7:13-14; Luke 13:24
c|Become like little children|Matt 18:3-4; Mark 10:14-15; Luke 18:16-17
w|Unless your righteousness exceeds that of the scribes and Pharisees|Matt 5:20
c|Come to me, all who labor|Matt 11:28; John 7:37
c|Work for the food that remains to eternal life|John 6:27`,
'Follow and obey':`
c|Follow me|Matt 4:19; 9:9; Mark 2:14; Luke 5:27; John 1:43; 21:19; 21:22
c|Deny yourself, take up your cross daily and follow me|Matt 16:24; Mark 8:34; Luke 9:23; 14:27
w|Count the cost|Luke 14:28-33
w|Whoever loves family more than me is not worthy of me|Matt 10:37; Luke 14:26
c|If you love me, keep my commandments|John 14:15; 14:21; 14:23-24
c|Hear my words and do them|Matt 7:24-27; Luke 6:46-49; 8:21; 11:28
c|Remain in me, in my word and in my love|John 15:4-10; 8:31-32
c|Keep and teach even the least of the commandments|Matt 5:17-19
c|Be perfect, as your Father in heaven is perfect|Matt 5:48
c|Let your light shine before people|Matt 5:14-16; Mark 4:21-22; Luke 8:16
t|You are the salt of the earth|Matt 5:13; Mark 9:50; Luke 14:34-35
c|Rejoice when you are persecuted for my sake|Matt 5:11-12; Luke 6:22-23`,
'Leadership and service':`
c|Whoever wants to be great must be your servant|Matt 20:25-28; Mark 9:35; 10:42-45; Luke 22:25-27
p|Do not be called Rabbi, Father or Master|Matt 23:8-10
w|Whoever exalts himself will be humbled|Matt 23:12; Luke 14:7-11; 18:14
w|Whoever causes a little one to stumble|Matt 18:6-7; Mark 9:42; Luke 17:1-2
p|Do not despise one of these little ones|Matt 18:10-14
c|Say, We have done our duty|Luke 17:7-10
c|Freely you received, freely give|Matt 10:8
c|Feed my sheep|John 21:15-17`,
'Beware of deception':`
w|Beware of false prophets. Know them by their fruits|Matt 7:15-20; Luke 6:43-45
w|Beware of the leaven of the Pharisees|Matt 16:6; 16:11-12; Mark 8:15; Luke 12:1
w|Beware of the scribes|Mark 12:38-40; Luke 20:46-47
w|Let no one lead you astray|Matt 24:4-5; 24:23-26; Mark 13:5-6; 13:21-23; Luke 21:8
w|Not everyone who says Lord, Lord will enter|Matt 7:21-23; Luke 13:25-27
w|You void God's word by your tradition|Matt 15:3-9; Mark 7:6-13
w|The time comes when whoever kills you will think he serves God|John 16:1-4
w|Blasphemy against the Spirit will not be forgiven|Matt 12:31-32; Mark 3:28-30; Luke 12:10
c|Take care how you hear|Mark 4:24; Luke 8:18`,
'Watch and endure':`
c|Watch, for you do not know the hour|Matt 24:42-44; 25:13; Mark 13:33-37; Luke 12:35-40; 21:34-36
c|Endure to the end|Matt 10:22; 24:13; Mark 13:13; Luke 21:19
p|Do not fear those who kill the body. Fear God|Matt 10:26-31; Luke 12:4-7
p|Do not let your heart be troubled|John 14:1; 14:27
c|Confess me before people|Matt 10:32-33; Luke 12:8-9
c|Be wise as serpents and innocent as doves|Matt 10:16
c|Be faithful with what you are given|Matt 25:14-30; Luke 16:10-12; 19:12-27
p|Do not worry about what you will say|Matt 10:19-20; Mark 13:11; Luke 12:11-12; 21:14-15
c|Remember Lot's wife|Luke 17:31-33`,
'The table, the commission, and after the resurrection':`
c|Take, eat. Drink. Do this in memory of me|Matt 26:26-28; Mark 14:22-24; Luke 22:17-20
c|Go and make disciples, baptizing them|Matt 28:19; Mark 16:15-16
c|Teach them to observe all I commanded you|Matt 28:20
c|Repentance and forgiveness are to be preached to all nations|Luke 24:46-48
c|Wait for the promise of the Father|Luke 24:49; Acts 1:4-5
t|As the Father has sent me, so I send you|John 20:21-23
p|Do not be unbelieving, but believing|John 20:27-29
t|You will be my witnesses|Acts 1:8
t|It is more blessed to give than to receive|Acts 20:35`,
'To the seven assemblies':`
c|Ephesus: remember, repent, do the first works|Rev 2:1-7
c|Smyrna: do not fear. Be faithful to death|Rev 2:8-11
c|Pergamum: repent of holding Balaam's teaching|Rev 2:12-17
c|Thyatira: do not tolerate Jezebel. Hold fast|Rev 2:18-29
c|Sardis: wake up, strengthen what remains|Rev 3:1-6
c|Philadelphia: hold firmly what you have|Rev 3:7-13
c|Laodicea: be zealous and repent. Open the door|Rev 3:14-22`};
export const commands=Object.entries(G).map(([g,s])=>({g,items:s.trim().split('\n').map(l=>{const[k,t,r]=l.split('|');return{k,t,r}})}));
// The ten commands under the two loves, each opened by Jesus and the apostles: [command, source, [[inward dimension, refs]]]
export const lawTree={
'Love God':[
['Worship God alone','Ex 20:3; Deut 5:7',[['Worship in spirit and truth','John 4:23-24'],['Serving wealth','Matt 6:24'],['Loving the world','1 John 2:15-17; James 4:4'],['Divided loyalty','1 Kings 18:21; James 1:8']]],
['Reject idolatry','Ex 20:4-6; Deut 5:8-10',[['Covetousness is idolatry','Col 3:5; Eph 5:5'],['Religious traditions above God','Mark 7:6-9'],['Fear of man','John 12:42-43; Gal 1:10'],['Keep yourselves from idols','1 John 5:21; 1 Cor 10:14']]],
["Honor God's name",'Ex 20:7; Deut 5:11',[['Let your yes be yes','Matt 5:33-37'],['Saying Lord, Lord without doing','Luke 6:46; Matt 7:21-23'],['May your name be kept holy','Matt 6:9'],['Bearing His name and departing from evil','2 Tim 2:19']]],
['Remember the Sabbath','Ex 20:8-11; Deut 5:12-15',[['Made for man','Mark 2:27-28'],['Doing good on the Sabbath','Matt 12:9-14; Luke 13:10-17'],['Rest in Jesus','Matt 11:28-30'],['A rest that remains','Heb 4:9-11'],['Do not judge one another over days','Rom 14:5-6; Col 2:16-17']]]],
'Love your neighbor':[
['Honor father and mother','Ex 20:12; Deut 5:16',[['Not voided by tradition','Mark 7:9-13'],['Caring for parents','1 Tim 5:4; 5:8'],["Jesus provides for His mother",'John 19:26-27']]],
['Do not murder','Ex 20:13; Deut 5:17',[['Anger and contempt','Matt 5:21-22'],['Hatred','1 John 3:15; Lev 19:17'],['Reconciliation','Matt 5:23-24'],['Forgiveness','Matt 18:21-35; Col 3:13'],['Loving enemies','Matt 5:43-48; Rom 12:20-21'],['Praying for persecutors','Luke 23:34; Acts 7:60'],["Laying down one's life",'John 15:13; 1 John 3:16']]],
['Do not commit adultery','Ex 20:14; Deut 5:18',[['Lust','Matt 5:27-28; Job 31:1'],['The intentions of the heart','Mark 7:20-23'],['Faithfulness in marriage','Matt 19:4-6; Mal 2:14-16; Heb 13:4'],['Purity','1 Thess 4:3-8; 1 Cor 6:18-20'],['Honoring others','1 Tim 5:1-2']]],
['Do not steal','Ex 20:15; Deut 5:19',[['Exploitation','James 5:1-6; Lev 19:13'],['Work, and share','Eph 4:28'],['Restitution','Ex 22:1-4; Luke 19:8'],['Caring for those in need','1 John 3:17-18; Matt 25:35-40']]],
['Do not bear false witness','Ex 20:16; Deut 5:20',[['Lying','Col 3:9; Eph 4:25'],['Slander','James 4:11; Lev 19:16'],['Hypocrisy','Matt 23:27-28'],['Careless words','Matt 12:36-37'],['Speaking truth in love','Eph 4:15'],['False teaching','2 Pet 2:1']]],
['Do not covet','Ex 20:17; Deut 5:21',[['Beware of greed','Luke 12:15-21'],['Contentment','1 Tim 6:6-10; Heb 13:5'],['Paul and the inward command','Rom 7:7-8'],['Generosity','Acts 4:32-35; 2 Cor 9:6-8']]]]};
