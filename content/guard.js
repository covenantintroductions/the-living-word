// Feed & Guard the Flock. Blocks: text = paragraph, {h} heading, {r} passages shown in full, {l} list of [title, words, refs], {q} the questions about the scribes, {go} links
export const confess=[
'We believe the Bible is the word of God. It is true and infallible. No one can refute it, and it has full authority over us. Nothing on this site says otherwise, and nothing here should ever be read that way.',
'When we speak of the scribes, or of people changing the word, we mean what people do. They change it by how they live. They change it by what they teach, by the rules they add, and by the books they write beside it. God\'s word itself stands. Their books and their ways are what must be tested.'];
export const guard=[
{id:'word',t:'God\'s Word Stands',s:'Why Scripture has the last word',icon:'book',b:[
'God does not lie, so His word does not fail. Jesus said the Scripture cannot be broken. He answered the devil with it, He answered the teachers with it, and He said His own words would outlast heaven and earth.',
{r:'Num 23:19; Ps 12:6; 19:7-11; 119:89; 119:160; Isa 40:8; Matt 5:18; 24:35; John 10:35; 17:17'},
{h:'Where it came from'},'Men wrote it, but it did not begin with men. The Spirit of God spoke through them.',{r:'2 Sam 23:2; 1 Thess 2:13; 2 Tim 3:14-17; 2 Pet 1:19-21'},
{h:'What people do to it'},'Scripture never says that God\'s word has failed. It does say, many times, that people reject it, twist it, add to it, or hide it behind their own rules. The fault is always with the person.',{r:'Jer 8:8-9; Mark 7:8-13; 2 Cor 4:2; 2 Pet 3:15-16; Rom 3:3-4'},
{h:'So we do not touch it'},'God warns us in the Law, in the Proverbs and at the close of Revelation. Do not add. Do not take away.',{r:'Deut 4:2; Prov 30:5-6; Rev 22:18-19'}]},
{id:'test',t:'How to Test Any Teaching',s:'Go back to Jesus and the apostles, then look at the shadow',icon:'seal',b:[
'You can use this on any sermon, any book, any video, and on everything in this app. The people in Berea tested Paul himself this way, and Scripture calls them noble for it.',{r:'Acts 17:11; 1 Thess 5:19-22; 1 John 4:1'},
{h:'Seven questions, in order'},{l:[
['1. What did Jesus say?','Begin with Him. The Father told us to listen to His Son.','Matt 17:5; John 12:48-50; Heb 1:1-2'],
['2. What did His apostles teach?','He sent them, and He promised them the Spirit of truth. Their teaching is the foundation.','John 16:13; Acts 2:42; Eph 2:20; 1 John 4:6'],
['3. Is the shadow there?','Now go to the Law, the Prophets and the Psalms. What God does in Christ was told before. A true teaching agrees with both.','Luke 24:44-47; Acts 26:22-23; Col 2:16-17; Heb 10:1'],
['4. What do the verses around it say?','Read the whole chapter. The devil quoted a true verse and used it wrongly.','Matt 4:5-7; Neh 8:8'],
['5. Is there more than one witness?','Do not build a teaching on one hard verse when many plain ones say something else.','Deut 19:15; 2 Cor 13:1; Matt 4:7'],
['6. What has been added?','Take away every word that came from a person. See whether the teaching still stands.','Mark 7:7-8; Gal 1:6-9; Col 2:20-23'],
['7. What fruit does it bear?','Does it lead people to love Jesus and do what He says, or to follow a man?','Matt 7:15-20; John 14:23-24; Acts 20:30; 1 Tim 1:5']]},
{h:'What to do with the answer'},'If it agrees, hold it and do it. If it goes against what Jesus and His apostles taught, let it go, whoever said it. If Scripture is quiet, be quiet too.',{go:[['test','Test a teaching now','Type any phrase and see the passages','seal'],['guard-quiet','Where Scripture is quiet','What to do with gray areas','note'],['shadows','Types & Shadows','The story told before He came','lamb']]}]},
{id:'voice',t:'Listen to His Voice',s:'Doing what He said, and not what seems good to us',icon:'staff',b:[
'Jesus said His sheep hear His voice and follow Him. From the garden until now, God has asked His people for the same thing: listen, trust Me, and do what I say.',{r:'Ex 15:26; 1 Sam 15:22; Matt 7:21-27; Luke 6:46; John 10:27; James 1:22-25'},
{h:'Our own idea of good'},'Much harm has been done by people who meant well. Eve saw that the fruit was good. Saul kept the best animals to offer to God. Uzza reached out to steady the ark. What seemed good was not what God had said.',
{l:[['Eve','She judged by what she saw.','Gen 3:6'],['Nadab and Abihu','They brought fire God had not commanded.','Lev 10:1-3'],['Saul','He kept what God said to destroy, and called it an offering.','1 Sam 15:13-23'],['Uzza','David said later that they had not sought God in the way He commanded.','1 Chr 13:9-10; 15:13'],['Peter','He loved Jesus, and tried to turn Him from the cross.','Matt 16:21-23']]},
{h:'Trust Him instead'},{r:'Prov 3:5-7; 14:12; Isa 55:8-9; John 15:10-14'},
'This is not how we earn His love. He loved us first. He gives us His Spirit so that we can do what we could never do alone.',{r:'Ezek 36:26-27; John 14:15-17; Eph 2:8-10; Phil 2:12-13; 1 John 4:19'}]},
{id:'tradition',t:'Two Kinds of Tradition',s:'What the apostles handed down, and what people added',icon:'scroll',b:[
'The New Testament uses one Greek word for both. One kind we must hold. The other kind we must test, and refuse when it sets aside what God said.',
{l:[['Hold this: what the apostles handed down','They taught it by word and by letter. We have their letters. Anything said to be from them must agree with what they wrote.','1 Cor 11:2; 15:1-4; 2 Thess 2:15; 3:6; 2 Tim 1:13-14'],['Test this: what people added','Jesus did not rebuke the elders for being old fashioned. He rebuked them because their rule had pushed out God\'s command.','Isa 29:13; Matt 15:3-9; Mark 7:6-13; Col 2:8']]},
{h:'How a tradition grows'},'It often starts small. Someone wants to help people obey, so he adds a rule. The next generation teaches the rule. In time the rule is guarded more carefully than the command. Ask of any custom: where is this written? If it is not written, no one may lay it on another as a command of God.',{r:'Matt 23:4; 23:23-24; Acts 15:10-11; 15:28; Gal 5:1'},
{h:'The faith was delivered once'},'We are not waiting for a new gospel. It was given once for all. Our part is to keep it whole and pass it on.',{r:'Gal 1:8-9; 1 Tim 6:20-21; 2 Tim 2:2; Jude 3; 2 John 9-10'}]},
{id:'books',t:'Be Careful with Books',s:'Be rooted in Scripture first',icon:'pen',b:[
'A good book can point you to Scripture. No book can stand beside it. This is true of study notes, commentaries, famous teachers, old writings, and the words in this app.',{r:'Eccl 12:12; 1 Cor 3:4-7; 4:6; Col 2:6-8'},
{h:'Why the order matters'},'If you learn a system first, you will find it in every verse. If you learn the words of Jesus first, you will notice when a system leaves something out. A person who knows the true Shepherd\'s voice does not follow a stranger.',{r:'John 8:31-32; 10:4-5; Eph 4:14-15; Heb 5:13-14'},
{h:'Before you take up a book'},{l:[
['Read the Gospels and Acts first','Know what Jesus said and did, and what the apostles preached.','Luke 1:1-4; John 20:30-31; Acts 1:1-3'],
['Know the whole gospel','Jesus the Christ came, as the Scriptures said. He died for our sins, was buried, rose on the third day and was seen. He reigns, and He is coming to judge. God calls everyone to repent and believe.','Acts 10:34-43; 17:30-31; 20:20-21; 20:27; 1 Cor 15:1-8'],
['Keep the Bible open beside it','Look up every verse it names, and read what comes before and after.','Acts 17:11'],
['Notice what it leaves out','A teaching can be made of true pieces with the hard parts missing.','Jer 26:2; Acts 20:26-27; 2 Tim 4:3-4'],
['Do not be shaken by a name','Some in Thessalonica were troubled by a letter that claimed to come from Paul.','Gal 2:11-14; 2 Thess 2:1-3'],
['Read with others','Do not let one voice teach you alone in a corner.','Prov 11:14; 18:17; Col 3:16']]},
'Nothing is wrong with reading. Paul asked for his books when he was in prison. But the Scriptures are what he told Timothy to continue in, and what he said are God-breathed.',{r:'2 Tim 3:14-17; 4:13'}]},
{id:'quiet',t:'Where Scripture Is Quiet',s:'Leave gray areas alone',icon:'note',b:[
'Some things God has told us plainly. Some things He has kept to Himself. We do what is plain. We do not build teachings, fears or rules out of what He has not said.',{r:'Deut 29:29; Acts 1:6-8; 1 Cor 4:6'},
{h:'Three simple rules'},{l:[
['If God commanded it, do it','No one may call it optional.','Matt 5:19; John 14:21'],
['If God forbade it, do not do it','No one may call it freedom.','Rom 6:1-2; 1 Pet 2:16; Jude 4'],
['If God is quiet, do not make a law of it','Do not bind your brother with it and do not fight over it. If you doubt, leave it alone. Doing it against your own conscience is sin for you.','Rom 14:1-5; 14:13; 14:22-23; 2 Tim 2:23; Titus 3:9']]},
{h:'Do not confuse the two'},'Not every difference is heresy. Paul told the assembly to receive a brother who saw food and days another way. But he would not give way for a moment when the gospel itself was being changed. Know which one is in front of you.',{r:'Rom 14:10-12; 14:19; 15:5-7; Gal 2:4-5'}]},
{id:'saved',t:'What It Means to Be Saved',s:'Hear, believe, repent, be baptized, receive, and abide',icon:'water',b:[
'Only God saves. Scripture also speaks of a believer who will save some, or who saves a soul from death by turning someone back. We do not do the saving. We carry the message, and we love people enough to tell them all of it.',{r:'Jonah 2:9; Acts 4:12; 1 Cor 9:22; 1 Tim 4:16; James 5:19-20; Jude 22-23'},
{h:'Saved from what?'},'From our sins, from death, and from the wrath to come. Saved into a new life with God and a people who belong to Him.',{r:'Matt 1:21; Rom 5:8-10; 6:23; Eph 2:1-7; Col 1:13-14; 1 Thess 1:9-10'},
{h:'What the apostles told people to do'},{l:[
['Hear the good news','Faith comes by hearing. Someone has to speak.','Rom 10:14-17'],
['Believe in the Lord Jesus','Not only that He is real. Trust Him and give yourself to Him.','John 3:16-18; 3:36; Acts 16:31; Rom 10:9-10'],
['Repent','Turn from sin, and turn to God.','Luke 13:3; 24:47; Acts 3:19; 17:30; 26:20'],
['Be baptized','Into His death, to rise and walk in new life.','Mark 16:16; Acts 2:38; 22:16; Rom 6:3-4; Gal 3:27; 1 Pet 3:21'],
['Receive the Holy Spirit','He is the gift of God, and He gives the power to live this life.','Acts 2:38-39; 5:32; Rom 8:9-14; Titus 3:5-7'],
['Continue','Stay in His word, with His people, to the end.','Matt 24:13; John 15:4-6; Acts 2:42; 14:22; Col 1:21-23; Heb 3:14']]},
{h:'Every account, side by side'},'Read how people came to Jesus in Acts. The order is not always the same. God gave the Spirit to Cornelius before the water. But look at what is there each time.',{l:[
['Pentecost','They were cut to the heart and asked what to do.','Acts 2:37-42'],['Samaria','They believed Philip\'s message and were baptized.','Acts 8:12; 8:14-17'],['The Ethiopian','He heard Jesus preached from Isaiah, and asked for the water himself.','Acts 8:35-36; 8:38-39'],['Saul','He had seen the Lord and prayed three days. Then he was told to get up and be baptized.','Acts 9:9-18; 22:14-16'],['Cornelius','The Spirit came while Peter was still speaking. Then Peter commanded baptism.','Acts 10:44-48'],['Lydia','The Lord opened her heart.','Acts 16:14-15'],['The jailer','He believed and was baptized the same hour of the night.','Acts 16:30-34'],['Corinth','They heard, believed and were baptized.','Acts 18:8'],['Ephesus','They knew only John\'s baptism, so Paul told them of Jesus.','Acts 19:1-6']]},
{h:'All of it is a gift'},'None of this is payment. Believing, turning and going into the water are how we come to the One who already gave everything. The thief had nothing to bring, and Jesus received him.',{r:'Luke 23:39-43; Rom 3:23-26; Eph 2:8-10; Titus 3:4-8'},
{go:[['study-baptism','Born of Water and Spirit','The full study on baptism','water'],['study-repentance','Repentance','What turning means','path'],['blog-the-gift','It Is All a Gift','Saved by grace, and led by the Holy Spirit','dove']]}]},
{id:'disciple',t:'Making Disciples',s:'More than a decision. A life that follows Jesus.',icon:'path',b:[
'A disciple is a learner. The Greek word means a pupil, one who stays with a teacher and becomes like him. Jesus did not send us to collect decisions. He told us to make disciples, baptize them, and teach them to do everything He commanded.',{r:'Matt 28:18-20; Luke 6:40; John 8:31-32'},
{h:'What Jesus asks of a disciple'},{l:[
['Come to Him','He is gentle, and He gives rest.','Matt 11:28-30'],['Deny yourself and follow','Count the cost. He comes before everything.','Luke 9:23-26; 14:26-33'],['Stay in His word','This is how He says you can know a true disciple.','John 8:31-32; 15:7-8'],['Love one another','This is how He says the world will know.','John 13:34-35'],['Bear fruit','It grows from staying in the vine.','John 15:1-8; Gal 5:22-25'],['Teach someone else','What you have heard, hand on to faithful people who will teach others.','2 Tim 2:2']]},
{h:'How Jesus and Paul did it'},'They did not only give lessons. They ate with people, walked with them, prayed with them, corrected them and wept over them. Paul said he gave them his own life along with the gospel.',{r:'Mark 3:13-15; John 13:12-17; Acts 20:18-21; 20:31; Phil 4:9; 1 Thess 2:7-12; Titus 2:1-8'},
{go:[['commands','The Commandments of Jesus','Everything He told us to do','tablets'],['gather','The Resource Library','Free guides for homes','wheat']]}]},
{id:'milk',t:'Feeding the Little Ones',s:'Sound teaching for new believers',icon:'bread',b:[
'A newborn needs milk, and needs it often. Do not hand a new believer arguments, charts and hard questions. Give Jesus, plainly, from the Scriptures, and stay close.',{r:'Isa 40:11; 1 Pet 2:1-3; 1 Cor 3:1-2; 1 Thess 2:7-8'},
{h:'The first things'},'Hebrews names the foundation. These six come first.',{l:[
['Repentance from dead works','','Heb 6:1; Acts 26:20; Rom 6:11-13'],['Faith toward God','','Heb 6:1; 11:6; Rom 4:20-25'],['Baptisms','','Heb 6:2; Acts 2:38; Rom 6:3-5'],['Laying on of hands','','Heb 6:2; Acts 8:17; 13:2-3; 19:6'],['Resurrection of the dead','','Heb 6:2; John 5:28-29; 1 Cor 15:20-23'],['Eternal judgment','','Heb 6:2; Acts 17:31; 2 Cor 5:10; Rev 20:12-15']]},
{h:'Then help them grow'},'Milk is for a season. The goal is grown sons and daughters who can tell good from evil, and who are not carried off by every new teaching.',{r:'Eph 4:11-16; Heb 5:12-14; 2 Pet 1:5-8; 3:18'},
{h:'Guard them'},'Jesus spoke very strongly about anyone who makes a little one stumble.',{r:'Matt 18:5-6; 18:10-14; Rom 14:13; 1 Cor 8:9-13'}]},
{id:'shepherds',t:'Shepherds and Elders',s:'Feed the flock. Guard it. Do not own it.',icon:'staff',b:[
'Jesus asked Peter three times whether he loved Him. Each time He gave him work to do: feed My lambs, tend My sheep, feed My sheep. Love for Jesus shows in how we care for those who are His.',{r:'John 21:15-17; Jer 3:15'},
{h:'What shepherds are told to do'},{l:[
['Feed','Teach the whole counsel of God. Not a favorite part.','Acts 20:27-28; 1 Tim 4:13-16; 2 Tim 4:1-2'],['Guard','Watch yourself first, and then the flock. Some wolves come from inside.','Acts 20:28-31; Titus 1:9-11'],['Be an example','Not lords over people. Not for money.','Matt 20:25-28; 1 Pet 5:1-4'],['Seek the weak and lost','This is what God charged the shepherds of Israel with failing to do.','Ezek 34:2-6; 34:11-16; Luke 15:4-7'],['Give an account','Teachers will be judged more strictly.','Heb 13:17; James 3:1']]},
{h:'What they must be'},'The apostles looked at a person\'s life before his gifts.',{r:'1 Tim 3:1-7; Titus 1:5-9'},
{h:'When a shepherd is wrong'},'Honor those who work hard among you. Do not believe a charge without witnesses. But no one is above the word. Paul corrected Peter openly when the gospel was at stake.',{r:'1 Thess 5:12-13; 1 Tim 5:17-21; Gal 2:11-14'},
'There is one chief Shepherd, and the sheep are His.',{r:'John 10:11-16; 1 Pet 2:25; 5:4'}]},
{id:'everyone',t:'Every Believer\'s Part',s:'This is not only for pastors and elders',icon:'person',b:[
'Most of the letters were written to whole assemblies. When the apostles say to test, to teach, to warn and to hold fast, they are speaking to ordinary believers in ordinary homes.',{l:[
['Know the word yourself','','Col 3:16; Ps 119:11; 2 Tim 2:15'],['Test what you hear','','Acts 17:11; 1 Thess 5:21; 1 John 4:1'],['Contend for the faith','','Jude 3; Phil 1:27'],['Encourage one another every day','So that no one is hardened by sin.','Heb 3:12-14; 10:23-25'],['Teach and admonish one another','','Rom 15:14; Col 3:16'],['Bring back the one who wanders','','Gal 6:1-2; James 5:19-20'],['Be ready to answer','With gentleness and fear.','1 Pet 3:15-16; Col 4:5-6'],['Use the gift you were given','Every part of the body has work to do.','Rom 12:4-8; 1 Cor 12:12-27; 1 Pet 4:10-11'],['Teach your own household','','Deut 6:6-7; Eph 6:4; 2 Tim 1:5; 3:15']]},
'If you are young in the faith, you are not left out. Stay close to the word and to people who do what it says.',{r:'1 Tim 4:12; 1 John 2:12-14; 2:24-27'}]},
{id:'wolves',t:'False Teaching and How to Answer It',s:'Be firm about the truth and gentle with people',icon:'wolf',b:[
'Jesus and every apostle warned us. False teaching does not come with a label. It comes in sheep\'s clothing, often with Bible verses.',{r:'Matt 7:15; Acts 20:29-31; 2 Cor 11:3-4; 11:13-15; 2 Pet 2:1-3; Jude 4'},
{h:'Signs to watch for'},{l:[
['Another Jesus or another gospel','','2 Cor 11:4; Gal 1:6-9; 1 John 4:2-3; 2 John 7'],['It goes beyond the teaching of Christ','','2 John 9; 1 Tim 6:3-5'],['It turns grace into permission','','Rom 6:1-2; Jude 4'],['It adds to what Christ has done','','Gal 2:21; 5:1-4; Col 2:20-23'],['It draws people after a person','','Acts 20:30; Rom 16:17-18'],['It is after money','','1 Tim 6:5-10; 2 Pet 2:3'],['It says what people want to hear','','Jer 6:14; 2 Tim 4:3-4'],['It cannot be questioned','','3 John 9-10; John 9:34']]},
{h:'What the apostles call it'},'They use strong words: another gospel, destructive heresies, doctrines of demons. We should not soften what they said. A teaching that goes against the word of Christ is not a second opinion.',{r:'Gal 1:8-9; 1 Tim 4:1-2; 2 Pet 2:1; 2 John 9-11'},
{h:'How to answer a person'},'Someone can be wrong and still be willing to learn. Apollos loved God and knew only part. Priscilla and Aquila took him aside and showed him more. Begin there.',{l:[
['Look at yourself first','','Matt 7:3-5; Gal 6:1'],['Go to him alone','','Matt 18:15; Acts 18:24-26'],['Use Scripture, and be gentle','','2 Tim 2:24-26; Eph 4:15'],['Take witnesses, then tell the assembly','','Matt 18:16-17'],['If he will not stop dividing people, step away','Warn him once, and then again.','Rom 16:17; Titus 3:10-11'],['Keep the door open','Every correction is meant to bring someone home.','2 Cor 2:6-8; 2 Thess 3:14-15; James 5:19-20']]},
{go:[['shepherds','When the Shepherds Scatter','How it happened before, from Eden to Revelation','staff'],['written','Is It Written?','Common teachings, answered from Scripture','seal'],['study-false-teachers','False Teachers','The full study','wolf']]}]},
{id:'assembly',t:'What "Church" Means',s:'A people, not a place',icon:'wheat',b:[
'The word in the New Testament is ekklesia. It means an assembly, people who have been called together. Acts even uses it for a crowd in a city theater. No verse in the New Testament uses it for a building.',{r:'Matt 16:18; 18:15-20; Acts 7:38; 19:32; 19:39-41'},
{h:'Where they met'},'They met in homes, and for a time in the courts of the temple. They did not build a house for God, because they were the house.',{r:'Acts 2:46; 5:42; 20:20; Rom 16:3-5; 1 Cor 16:19; Col 4:15; Phm 2'},
{h:'Who is the temple?'},{r:'Acts 7:48-49; 1 Cor 3:16-17; Eph 2:19-22; 1 Pet 2:4-5'},
{h:'What they did together'},{l:[
['The apostles\' teaching, fellowship, breaking bread and prayer','','Acts 2:42; 20:7'],['Everyone brought something','A psalm, a teaching, all to build one another up.','1 Cor 14:26; Eph 5:18-21'],['They shared what they had','','Acts 2:44-45; 4:32-35; 1 John 3:16-18'],['They knew each other\'s lives','','James 5:13-16; Gal 6:2'],['They sent people out','','Acts 13:1-3']]},
'Meeting in a building is not a sin, and meeting in a house does not make us right. What matters is whether Jesus is the head, whether His word is obeyed, and whether His people truly love each other.',{r:'Matt 18:20; John 4:21-24; Col 1:18; Rev 2:1-5'}]},
{id:'begin',t:'A Simple Way to Begin',s:'For one person, one home, or a few friends',icon:'lampstand',b:[
'This is only a suggestion and not a command. Change it as you need. The passages are what matter.',{l:[
['Every day: hear Him','Read a little of a Gospel. Ask what Jesus is like, and what He is asking you to do. Then do it that day.','Mark 1:35; Luke 10:38-42; James 1:22'],
['Every week: gather','Eat together. Read one chapter out loud. Let everyone speak. Pray for each other by name.','Acts 2:42; 1 Tim 4:13; James 5:16'],
['Every week: look outward','Who is hungry, sick, alone or lost? Choose one and go.','Matt 25:35-40; James 1:27'],
['With one person: walk closely','Meet with someone newer than you. Open the first things together, one at a time.','2 Tim 2:2; Heb 6:1-2'],
['Always: test and hold','When you hear something new, take it through the seven questions together.','1 Thess 5:21']]},
{h:'Questions to ask each other'},{l:[['Where did you see God work this week?','','Ps 66:16'],['What did He say to you in His word, and did you do it?','','Luke 11:28'],['Is there anything to confess, or anyone to forgive?','','Matt 5:23-24; James 5:16; 1 John 1:7-9'],['Who are you praying for and telling about Jesus?','','Col 4:2-6']]},
{h:'Where to start reading'},{go:[['read-mrk-1','Mark','The shortest Gospel. What Jesus did.','book'],['read-jhn-1','John','Written so that you may believe','book'],['read-mat-5','Matthew 5 to 7','How His disciples live','tablets'],['read-act-1','Acts','What the apostles preached and how the first assemblies lived','flame'],['read-1jn-1','1 John','How to know you belong to Him','book']]},
{r:'Acts 20:32; Jude 24-25'}]},
{id:'scribes',t:'The Pen of the Scribes',s:'Fourteen questions on Jeremiah 8, Jeremiah 7 and the Law',icon:'scroll',b:[
'Jeremiah 8:8 is sometimes used to say that the Bible was corrupted. That is not what Jeremiah says, and it is not what we teach. Jeremiah charged the scribes with handling God\'s law falsely. He says why in the next verse: they had rejected the word of Yahweh. He still called the people back to that same law.',{r:'Jer 8:8-9; 26:4-6'},
'Read these questions as a warning about people, ourselves included. God\'s word stands.',{q:1},{go:[['study-lying-pen','The Pen of the Scribes','The full study','scroll']]}]}];
