/* Blog articles. Add a new entry to `articles` (or drop in another file and
   import it) to publish another post — the Blog list and article pages render
   from this array. Article body is an array of blocks:
     { t: 'p', s }            paragraph
     { t: 'h2', s }           section heading
     { t: 'takeaways', items: [{ lead, rest }] }   numbered lessons

   Source links used in the closing note. */
const SPOTIFY_SHOW = 'https://open.spotify.com/show/6wavsvqx7Sx7viV7H5qOS8'
const APPLE_SHOW =
  'https://podcasts.apple.com/au/podcast/its-not-just-the-numbers/id1570577993'
const YOUTUBE_EPISODE = 'https://www.youtube.com/watch?v=O6-O-L5vxJg'

export const articles = [
  {
    slug: 'ai-in-accounting',
    title: 'AI in Accounting: Team Member, Tool, or Both?',
    excerpt:
      'Artificial intelligence has arrived in accounting, but not in the way many expected. It’s not a single app or a single process. It’s everywhere, embedded in workflows, changing how firms scope engagements, price cleanup work, and train their people.',
    blocks: [
      {
        t: 'p',
        s: 'Artificial intelligence has arrived in accounting, but not in the way many expected. It’s not a single app or a single process. It’s everywhere, embedded in workflows, changing how firms scope engagements, price cleanup work, and train their people.',
      },
      {
        t: 'p',
        s: 'In the latest episode of It’s Not Just the Numbers, co-hosts Damien Greathead and Penny Breslin explored how AI is reshaping the day-to-day work of accounting firms. Their conversation moved beyond theory to real-world examples of how AI is being used in client engagements, what it means for team development, and why critical thinking, not coding, is the skill every firm must cultivate next.',
      },

      { t: 'h2', s: 'When AI Writes the Proposal' },
      {
        t: 'p',
        s: 'Breslin shared a case study that perfectly captures AI’s dual role as both team member and tool.',
      },
      {
        t: 'p',
        s: 'Her firm, MoneyPenny LLC, was asked to review the books of a new Canadian client. The client’s file was complex—multiple years behind, multiple currencies, and mixed classifications of assets and loans. Breslin’s offshore accounting team spent five hours dissecting the data and compiling a detailed Excel summary. But rather than spend another half-day translating that data into a client-ready proposal, Breslin turned to Claude, an AI assistant similar to ChatGPT.',
      },
      {
        t: 'p',
        s: 'She stripped the file of identifying details and uploaded it with a detailed prompt: describe the cleanup project in plain English, estimate the hours required based on three minutes per transaction, and include consulting time for the lead accountant.',
      },
      {
        t: 'p',
        s: 'Within minutes, the AI generated a professional two-page proposal—complete with task breakdowns, time estimates, and language that a non-accountant could understand.',
      },
      {
        t: 'p',
        s: '“It came back with 159 hours of work and broke it down by balance sheet, P&L, payables, GST/PST reconciliation—everything,” Breslin explained. “Then I asked it to redo the proposal assuming we’d only work on 2022 forward. It recalculated instantly, realized it had made an error, apologized, and corrected itself to 139 hours.”',
      },

      {
        t: 'p',
        s: 'The result wasn’t just efficiency, it was insight. When the proposal was sent to the firm’s client, the accountant admitted she would never have charged appropriately without seeing the full scope in writing. “She would have quoted 30 hours,” said Breslin. “Then realized halfway through that it was triple that. AI made it possible to see the real work before starting.”',
      },

      { t: 'h2', s: 'The Hidden Hours Firms Forget to Bill' },
      {
        t: 'p',
        s: 'The exercise also revealed a pervasive issue in most firms: unbilled administrative time. When Breslin’s AI-generated proposal included hours for prep and post-work, what she calls the “pre-flight and landing checks” of accounting, her client questioned the addition. “She said, ‘I didn’t know how much time I was leaving on the table.’”',
      },
      {
        t: 'p',
        s: 'Breslin compared the workflow to aviation: before and after every flight, crews run through checklists. “We’re not flying planes, but the principle is the same. Preparation and review are part of the job. Ignoring that time distorts pricing and burns out teams.”',
      },
      {
        t: 'p',
        s: 'For firm leaders, this anecdote underscores why AI is more than automation, it’s an awareness tool. By converting a mass of transactional detail into a structured summary, AI exposes the true cost of the work.',
      },

      { t: 'h2', s: 'AI as Colleague, Not Competitor' },
      { t: 'p', s: 'So is AI a team member or a tool? Both, says Breslin.' },
      {
        t: 'p',
        s: 'When she’s coding or embedding scripts into a website, it’s a tool—a technical assistant executing commands. But when she’s brainstorming, testing ideas, or analyzing data, AI behaves more like a junior colleague: curious, responsive, and occasionally wrong.',
      },
      {
        t: 'p',
        s: 'Greathead sees the same shift in his own solo consulting practice. “I keep ChatGPT and Perplexity open all day. It’s like having a smart researcher who never sleeps. I ask it to summarize, draft, or brainstorm, and then I review and refine,” he said. “But just like any team member, I have to verify the work.”',
      },
      {
        t: 'p',
        s: 'That verification step is key. In their discussion, both hosts emphasized that accountants who blindly accept AI outputs risk not only factual errors but also reputational damage. Greathead described testing an AI-generated sales-call follow-up email that “missed the tone and context completely.”',
      },
      {
        t: 'p',
        s: '“It got me thinking,” he said. “If you’re not reading, editing, or applying judgment, you’re not just outsourcing writing—you’re outsourcing thinking.”',
      },

      { t: 'h2', s: 'Training the Team for an AI Future' },
      {
        t: 'p',
        s: 'For Breslin, whose firm employs more than 80 accountants in Chennai, India, the question isn’t whether AI will replace bookkeepers or tax preparers, it’s how to prepare her team to move up the value chain.',
      },
      {
        t: 'p',
        s: '“It’s going to take work away, absolutely,” she said. “We’ll need fewer people touching keyboards and more people thinking critically.”',
      },
      {
        t: 'p',
        s: 'To get there, she’s focused on developing critical thinking skills, something she believes traditional accounting education often neglects. Inspired by her own Jesuit schooling, Breslin introduced an unconventional training exercise: reading and discussing a Forbes article on “seeing complex opportunities instead of fixating on crisis.”',
      },
      {
        t: 'p',
        s: 'The article’s metaphor—a rainforest where the trees and roots are interdependent—helped her team understand accounting systems as ecosystems.',
      },
      {
        t: 'p',
        s: '“I told them: stop looking at the general ledger in isolation. Think of the apps, integrations, and data flows as the roots of the forest,” she said. “Everything connects. You can’t fix one thing without understanding the whole environment.”',
      },
      {
        t: 'p',
        s: 'Team leaders were then challenged to apply the “rainforest mindset” to their client work and report back examples. Within days, they shared how it helped them anticipate downstream effects, improve communication, and spot inefficiencies earlier.',
      },
      {
        t: 'p',
        s: 'In Breslin’s view, AI plus critical thinking is the future accounting skill set. “I use AI to gamify learning,” she said. “Sometimes the games are about accounting, sometimes about geography. It’s about keeping the brain curious.”',
      },

      { t: 'h2', s: 'The New Discipline: Questioning the Bot' },
      {
        t: 'p',
        s: 'One recurring theme throughout the episode was the importance of reviewing and questioning AI outputs.',
      },
      {
        t: 'p',
        s: '“Accountants need to learn to talk back to the bot,” Breslin said. “Ask it why it made a decision. Challenge its assumptions. You have knowledge of the client the bot will never have—context, history, empathy.”',
      },
      {
        t: 'p',
        s: 'Greathead likened it to training staff. “You wouldn’t hand a file to an employee without any background or context,” he said. “Yet that’s exactly what people do with AI. If you want quality output, you have to set the scene, define the goal, and give it constraints—just like you would with a person.”',
      },
      {
        t: 'p',
        s: 'This process, sometimes called “prompt design”, is becoming a core professional competency. The better the input, the better the result. Or as Breslin put it, “You have to tell a story to the app to get the response you want.”',
      },

      { t: 'h2', s: 'Beyond Compliance: The Human Advantage' },
      {
        t: 'p',
        s: 'As the discussion wrapped up, both hosts agreed: AI will not eliminate accountants, but it will expose weaknesses in how firms train, communicate, and price their work.',
      },
      {
        t: 'p',
        s: 'Routine data entry, reconciliation, and report preparation will increasingly be automated. What remains is the human layer—judgment, context, and empathy.',
      },
      {
        t: 'p',
        s: '“You have empirical knowledge of the client that the bot’s never going to have,” said Breslin. “You have the ability to see beyond the transaction and understand what’s at stake.”',
      },
      {
        t: 'p',
        s: 'For Greathead, that’s precisely why firms must embed AI literacy into staff development now. “We spend hours training on tax updates and software changes,” he noted. “Maybe it’s time to spend the same energy helping our teams strengthen their critical-thinking muscles.”',
      },

      { t: 'h2', s: 'Takeaway for Accounting Leaders' },
      {
        t: 'p',
        s: 'For professional accountants evaluating where AI fits in their firm, It’s Not Just the Numbers offers five clear lessons:',
      },
      {
        t: 'takeaways',
        items: [
          {
            lead: 'Use AI as both tool and teammate.',
            rest: 'Treat it like a colleague—communicate, verify, and collaborate.',
          },
          {
            lead: 'Leverage AI for scoping and pricing.',
            rest: 'Automate file analysis to expose hidden hours and prevent under-billing.',
          },
          {
            lead: 'Train for thinking, not typing.',
            rest: 'Encourage curiosity, discussion, and systems-level understanding.',
          },
          {
            lead: 'Design prompts with context.',
            rest: 'The quality of your question determines the quality of the output.',
          },
          {
            lead: 'Protect the human advantage.',
            rest: 'Empathy, judgment, and client insight remain irreplaceable.',
          },
        ],
      },
    ],
    source: {
      note: 'This article is based on the episode “AI in Accounting: Team or Tool?” from the podcast It’s Not Just the Numbers, hosted by Damien Greathead and Penny Breslin. The show explores how accountants can build modern Client Accounting Services (CAS) practices that go beyond compliance. Listen on your preferred podcast platform.',
      spotify: SPOTIFY_SHOW,
      apple: APPLE_SHOW,
      youtube: YOUTUBE_EPISODE,
    },
  },
  {
    slug: 'teaching-critical-thinking-with-ai',
    title: 'How do we teach critical thinking when AI does more of the work?',
    excerpt: 'Think about someone in your firm who’s good at spotting when something doesn’t add up. How did they get good at it?',
    blocks: [
      { t: 'p', s: 'Think about someone in your firm who’s good at spotting when something doesn’t add up. How did they get good at it?' },
      { t: 'p', s: 'Chances are they spent years working through files, getting stuck and asking someone more experienced to take a look. Over time, they learned which differences mattered, which ones had a perfectly ordinary explanation and when to pick up the phone and ask the client.' },
      { t: 'p', s: 'Penny and I talked about this on It’s Not Just the Numbers. As AI takes on more of the routine work, some of those opportunities to learn disappear from the day-to-day job. We still expect people to exercise judgment when they review the work. Where are they going to get the practice?' },
      { t: 'h2', s: 'What would make you stop?' },
      { t: 'p', s: 'During tax season, we tested Juno with one of the accounting firms we support at MoneyPenny. We saved time collecting and extracting information from tax documents. Someone still had to review what came out and transfer the data into UltraTax.' },
      { t: 'p', s: 'Say you’re that reviewer and two entries look almost identical. Did the client upload the same document twice? Are they two separate items? What would you go back and check before deciding?' },
      { t: 'p', s: 'With an experienced reviewer, those questions can go by pretty quickly. Someone newer to the work might see two entries, check that both have supporting documents and move on. Both people have reviewed the file. Only one has paused to ask why those two entries are there.' },
      { t: 'p', s: 'The same thing happens in bookkeeping. A payment to a familiar supplier might look like an ordinary expense. Then you remember the client opened a second location that month. Now it’s worth asking what the payment covered. Knowing a little more about the business changes what you notice in the file.' },
      { t: 'h2', s: 'Let people hear how the reviewer thought it through' },
      { t: 'p', s: 'The next time someone catches something in review that could easily have slipped through, keep the example. Take out the client details and give the team the information the reviewer had at the time. Ask them what would make them pause, what they’d check first and what they’d ask the client if they still couldn’t explain it.' },
      { t: 'p', s: 'Then have the reviewer talk through what caught their eye. Maybe they recognised the transaction from another report. Maybe the amount looked fine but the timing made no sense. Someone else on the team might have noticed a different clue or found a quicker way to check.' },
      { t: 'p', s: 'I’d spend more time on that discussion than on whether everyone got the answer right. How often does a junior team member get to hear what was going through a manager’s head before they left a review note? Ten minutes with a real file can give them something they’ll remember the next time they see one like it.' },
      { t: 'h2', s: 'Take that same habit into the client conversation' },
      { t: 'p', s: 'I find AI most useful when it gives me another question to ask. If an answer surprises me, I want to know why. Did I leave out a detail about the client? Has it picked up something I missed? What would I check before I gave the client my view?' },
      { t: 'p', s: 'Say a client asks why their margins are down. You can get to the figures pretty quickly. The conversation gets interesting when you find out they’ve been taking on smaller jobs to keep the team busy. How much time are those jobs actually taking? Are they filling gaps in the schedule or pushing out better work? You get to a better answer once you know what’s changed in the business.' },
      { t: 'p', s: 'If you want your team to have more of those conversations, start with the work they already do. At your next team meeting, ask someone to bring a file that made them stop and say, Hang on, does that make sense? Give them a few minutes to explain what they saw and what they did next. That’s the sort of thinking I want more people in the firm to get comfortable doing out loud.' },
      { t: 'h2', s: 'About It’s Not Just the Numbers' },
      { t: 'p', s: 'It’s Not Just the Numbers is a Beyond Numbers podcast hosted by Damien Greathead and Penny Breslin. We talk about how accounting and bookkeeping firms develop their teams, choose technology, price their work and build advisory services clients value.' },
    ],
  },
  {
    slug: 'tax-season-priorities',
    title: 'When tax-season priorities change, does your team know what to do next?',
    excerpt: 'A partner gets off a call and tells a manager that a particular tax return needs to move up the list. The manager puts it in Slack. Meanwhile, the person preparing the return is…',
    blocks: [
      { t: 'p', s: 'A partner gets off a call and tells a manager that a particular tax return needs to move up the list. The manager puts it in Slack. Meanwhile, the person preparing the return is working through the queue in the practice management system. They’ll get to that return when the queue tells them to.' },
      { t: 'p', s: 'Everyone’s doing what they think they’re meant to be doing. By the time someone asks why the return hasn’t moved, you’ve already lost time working out who knew what.' },
      { t: 'p', s: 'Penny and I kept coming back to this in our tax-season debrief on It’s Not Just the Numbers. When priorities were shifting, the firms that handled it well had someone responsible for coordinating the work and a place where the team could see what had changed.' },
      { t: 'h2', s: 'Use the priority field while it still matters' },
      { t: 'p', s: 'A lot of practice management tools already give you a way to flag a job as a priority. The question is what happens after a partner decides something needs to move. Who updates the job? Does the person doing the work know what to put down to pick it up? If three partners all have an urgent return, who decides which goes first?' },
      { t: 'p', s: 'I’d work through those questions with the team before the next busy period. Agree where the current priority, owner and next action live. When a decision is made in a call or a chat, update the job while everyone still remembers what was agreed.' },
      { t: 'p', s: 'This applies to partners as much as it does to the production team. Next time you want a status update, open the job before you message the person working on it. Can you tell what’s holding it up and who’s meant to do something next? If you can’t, that’s a useful conversation to have about what the team records.' },
      { t: 'h2', s: 'Use the same information to talk to clients' },
      { t: 'p', s: 'A workflow can also tell you which jobs keep becoming urgent for the same reason. Think of the client whose return seems to take over the week every April. Pull up the last couple of jobs and look at when you asked for information, when it arrived and how long the team had to finish once it came in.' },
      { t: 'p', s: 'Now you have something concrete to discuss. If the documents routinely come in later than agreed, you can talk about a realistic turnaround or whether the terms of the engagement still make sense. You can also see when the delay was yours. Maybe the team asked for one missing item, waited a week and then realised it needed three more.' },
      { t: 'p', s: 'Pick one job that went sideways last season and walk it through with the people who actually did the work. Find the point where someone needed information they couldn’t see. Fix that handoff while there’s still time to practise it on a normal week.' },
      { t: 'h2', s: 'About It’s Not Just the Numbers' },
      { t: 'p', s: 'It’s Not Just the Numbers is a Beyond Numbers podcast hosted by Damien Greathead and Penny Breslin. We talk about how accounting and bookkeeping firms develop their teams, choose technology, price their work and build advisory services clients value.' },
    ],
  },
  {
    slug: 'next-hire-ai-engineer',
    title: 'Should your accounting firm’s next hire be an AI engineer?',
    excerpt: 'When we hired Swathi at MoneyPenny, she came in with a degree in AI and no accounting background. One of the first things she did was sit with Kokila and watch what happened when a…',
    blocks: [
      { t: 'p', s: 'When we hired Swathi at MoneyPenny, she came in with a degree in AI and no accounting background. One of the first things she did was sit with Kokila and watch what happened when a duplicate transaction showed up in the general ledger.' },
      { t: 'p', s: 'Kokila was moving between three screens to check where the entries had come from and work out which one to keep. Swathi came back the next day with a tool that brought the possible duplicate, the memo, the source and the audit trail together. Kokila could see the information she needed to make the call in one place.' },
      { t: 'p', s: 'Penny and I talked about this on It’s Not Just the Numbers. The part I keep coming back to is that Swathi found the problem by sitting next to the person doing the work. I wonder whether that job would ever have made it onto a project brief. When you’ve been clicking through the same screens for years, it’s easy to think of it as just how the work gets done.' },
      { t: 'h2', s: 'Work out where the team is losing time' },
      { t: 'p', s: 'When a firm is busy, another accountant feels like the obvious hire. Sometimes that’s exactly what you need. Before you write the job ad, spend some time watching what your existing team does between the bits that require accounting expertise.' },
      { t: 'p', s: 'Where are people copying something from one system into another? What do they have to look up before they can make a decision? Which parts of the job can they do only because someone showed them a workaround two years ago?' },
      { t: 'p', s: 'If you find the same friction across several teams, there may be an ongoing job for someone who understands systems and can build alongside the accountants. If you’ve got one well-defined problem, you may be able to fix it by changing how you use a tool you already pay for or bringing in someone for a specific project. Either way, I’d start by letting that person watch an actual job go through.' },
      { t: 'h2', s: 'Decide what’s worth building' },
      { t: 'p', s: 'Penny remembered working with programmers who would build features because they could. I think about that when I look at how many apps some firms already have. It’s easy to see a new tool working in a demo and forget that someone will have to maintain it, explain it to new staff and work out what happened when it gives an unexpected result.' },
      { t: 'p', s: 'For a first project, pick a task that comes up regularly and give it a clear owner. Before building anything, check whether the firm’s existing software can handle it. If you do build something, have the person who does the job try it on real cases and tell you where they still have to go back to the old process. That’s how you find out whether you’ve saved them time or given them another screen to check.' },
      { t: 'p', s: 'If you’re deciding who to hire next, ask someone on your team to show you a task they wish they never had to do again. Watch the whole thing. What you see may change the job description before you’ve even posted it.' },
      { t: 'h2', s: 'About It’s Not Just the Numbers' },
      { t: 'p', s: 'It’s Not Just the Numbers is a Beyond Numbers podcast hosted by Damien Greathead and Penny Breslin. We talk about how accounting and bookkeeping firms develop their teams, choose technology, price their work and build advisory services clients value.' },
    ],
  },
  {
    slug: 'automating-client-reporting',
    title: 'What would you automate if you followed one job from start to finish?',
    excerpt: 'At Regional Business Services in Townsville, a pharmacy’s monthly report starts as an attachment in an inbox. For the accounting team, getting that attachment is only the first…',
    blocks: [
      { t: 'p', s: 'At Regional Business Services in Townsville, a pharmacy’s monthly report starts as an attachment in an inbox. For the accounting team, getting that attachment is only the first step. The information needs to be sorted by store, put into a spreadsheet and turned into something the client can use. Then someone has to prepare the email that goes with it.' },
      { t: 'p', s: 'Trent Yesberg and his team used Claude to help write scripts for that workflow. The pharmacy systems send their reports to a monitored inbox. From there, the scripts sort the files, assemble the information by store and prepare a draft email with a PDF. The team reviews what’s been prepared before it goes out.' },
      { t: 'h2', s: 'The first thing I’d look at is the handoff' },
      { t: 'p', s: 'What I like about this example is that you can see exactly where the time goes. The team knows what a good report looks like. They’ve been producing it for years. Much of the work is getting the same information from one place to another so someone can review it.' },
      { t: 'p', s: 'If you’re looking for a place to start in your own firm, sit with someone while they prepare a recurring report. Watch what they download, rename, copy and check. Ask them what they do when one file is missing or a client sends it in a different format. Those details will tell you which parts are predictable enough to automate and where somebody still needs to make a call.' },
      { t: 'p', s: 'I’d start with one report and run the new process alongside the old one for a cycle. Give the reviewer both outputs. Can they tie the numbers back to the source? What did they still have to fix? You want to know how much work is left at the end, because that’s where a lot of the promised time savings can disappear.' },
      { t: 'h2', s: 'Decide where the time will go' },
      { t: 'p', s: 'Once the report takes less time to prepare, ask the person who used to assemble it what they could do with the time back. For a pharmacy client, it might be looking at why one store is performing differently from another and asking the owner what’s changed. For a team up against deadlines, it might mean getting the rest of the month’s reports out on time.' },
      { t: 'p', s: 'I’d decide that alongside the team before starting the next automation. You’ll learn as much from what they choose to do with the time as you will from how much of it you save.' },
      { t: 'h2', s: 'About It’s Not Just the Numbers' },
      { t: 'p', s: 'It’s Not Just the Numbers is a Beyond Numbers podcast hosted by Damien Greathead and Penny Breslin. We talk about how accounting and bookkeeping firms develop their teams, choose technology, price their work and build advisory services clients value.' },
    ],
  },
  {
    slug: 'invisible-advisory-work',
    title: 'Where does the work that isn’t on your advisory schedule go?',
    excerpt: 'A client emails to ask whether they can afford to hire someone. Your team pauses the month-end close, pulls the numbers and spends an hour working through the question. The client…',
    blocks: [
      { t: 'p', s: 'A client emails to ask whether they can afford to hire someone. Your team pauses the month-end close, pulls the numbers and spends an hour working through the question. The client gets an answer they can act on. At the end of the month, the job report shows that the close took longer than expected.' },
      { t: 'p', s: 'If you’re looking at capacity or deciding what to charge that client next year, that’s a problem. You can see the close ran over. You can’t see the work the team stopped to do or what it was worth to the client.' },
      { t: 'p', s: 'Jeanne Hardy, who founded the advisory firm Creative Business and the practice management platform Levvy, has put a number on this. At Creative Business, ad hoc requests accounted for roughly 25 to 30 percent of the work time they tracked. I’d be more interested in finding out what that number looks like in my own firm than assuming it applies across the board.' },
      { t: 'h2', s: 'Make the request easy to record' },
      { t: 'p', s: 'Jeanne describes good practice management in terms of noise-cancelling headphones. I like that image. Think how much easier it is to answer a client’s question when the request, the relevant numbers and the last conversation are all there when you open the job.' },
      { t: 'p', s: 'Start with what your team already uses. For a couple of weeks, ask them to record the work that comes in between the scheduled jobs. A sentence about what the client needed, who picked it up and roughly how long it took is enough to get started. If there’s context the next person would need, put it on the job while it’s fresh.' },
      { t: 'h2', s: 'Look at what clients keep asking for' },
      { t: 'p', s: 'At the end of those two weeks, sit down with the team and look at the requests together. Some will be quick questions you’re happy to include in the fee. Some will be repeat requests that belong in the monthly scope. Others might show you an advisory service the client already values enough to ask for.' },
      { t: 'p', s: 'I’d start with a client you enjoy working with. If they keep asking whether they can afford another hire, there’s an opportunity to plan for that conversation. You can agree what you’ll bring, when you’ll meet and what it will cost. Your team can put the work on the calendar, and the client knows when they’ll get help with the decision.' },
      { t: 'h2', s: 'About It’s Not Just the Numbers' },
      { t: 'p', s: 'It’s Not Just the Numbers is a Beyond Numbers podcast hosted by Damien Greathead and Penny Breslin. We talk about how accounting and bookkeeping firms develop their teams, choose technology, price their work and build advisory services clients value.' },
    ],
  },
]

export const getArticle = (slug) => articles.find((a) => a.slug === slug)
