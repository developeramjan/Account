import test from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULT_PROFILE, TEMPLATE_PRESETS } from '../data/catalog';
import {
  buildShieldBadgeUrl,
  generateGitCommands,
  generateProfileReadme,
  mapGitHubApiToProfile,
  sanitizeUsername,
} from './readmeGenerator';
import { evaluateProfileReadiness } from './profileAudit';

test('sanitizeUsername strips leading @ and invalid characters', () => {
  assert.equal(sanitizeUsername(' @ramjan-dev '), 'ramjan-dev');
  assert.equal(sanitizeUsername('john doe!@#'), 'johndoe');
  assert.equal(sanitizeUsername('   '), 'your-username');
});

test('generateProfileReadme interpolates username across widgets and headers', () => {
  const md = generateProfileReadme({
    ...DEFAULT_PROFILE,
    username: 'ramjan-islam',
    displayName: 'Ramjan Islam',
    headerStyle: 'typing',
    includeBanglaGreeting: true,
  });

  assert.match(md, /Assalamu\+Alaikum/i);
  assert.match(md, /github\.com\/ramjan-islam/);
  assert.match(md, /github-readme-stats\.vercel\.app\/api\?username=ramjan-islam/);
  assert.match(md, /streak-stats\.demolab\.com\?user=ramjan-islam/);
  assert.match(md, /## Tech Stack & Tools/);
  assert.match(md, /## Featured Projects/);
});

test('generateProfileReadme supports minimal markdown-list style without shields', () => {
  const minimalPreset = TEMPLATE_PRESETS.find((t) => t.id === 'minimal')!;
  const md = generateProfileReadme({
    ...DEFAULT_PROFILE,
    ...minimalPreset.patch,
    username: 'nadia-dev',
    displayName: 'Nadia Rahman',
  });

  assert.match(md, /^# Assalamu Alaikum! I'm Nadia Rahman/);
  assert.match(md, /- \*\*Frontend:\*\*/);
  assert.doesNotMatch(md, /img\.shields\.io\/badge\/React/);
  assert.doesNotMatch(md, /streak-stats\.demolab\.com/);
});

test('buildShieldBadgeUrl properly encodes skill names and colors', () => {
  const url = buildShieldBadgeUrl(
    { id: 'cpp', name: 'C++', category: 'Languages', logo: 'cplusplus', color: '00599C', logoColor: 'FFFFFF' },
    'for-the-badge',
  );
  assert.equal(
    url,
    'https://img.shields.io/badge/C%2B%2B-00599C?style=for-the-badge&logo=cplusplus&logoColor=FFFFFF',
  );
});

test('generateGitCommands targets the exact special username/username repo', () => {
  const commands = generateGitCommands('@ramjan-dev');
  assert.match(commands, /git clone https:\/\/github\.com\/ramjan-dev\/ramjan-dev\.git/);
  assert.match(commands, /cd ramjan-dev/);
  assert.match(commands, /git push origin main/);
});

test('mapGitHubApiToProfile excludes forks and self profile repo while mapping languages', () => {
  const mapped = mapGitHubApiToProfile(
    {
      login: 'octocat',
      name: 'The Octocat',
      bio: 'Building open source tools',
      location: 'San Francisco',
      public_repos: 12,
      followers: 500,
      following: 10,
      blog: 'octocat.dev',
    },
    [
      {
        id: 1,
        name: 'octocat',
        description: 'Special profile repo',
        html_url: 'https://github.com/octocat/octocat',
        homepage: null,
        language: null,
        fork: false,
      },
      {
        id: 2,
        name: 'forked-lib',
        description: 'A fork',
        html_url: 'https://github.com/octocat/forked-lib',
        homepage: null,
        language: 'Rust',
        fork: true,
      },
      {
        id: 3,
        name: 'awesome-cli',
        description: 'Fast developer CLI tool',
        html_url: 'https://github.com/octocat/awesome-cli',
        homepage: 'https://cli.octocat.dev',
        language: 'Go',
        fork: false,
      },
    ],
    DEFAULT_PROFILE,
  );

  assert.equal(mapped.username, 'octocat');
  assert.equal(mapped.displayName, 'The Octocat');
  assert.equal(mapped.projects.length, 1);
  assert.equal(mapped.projects[0].name, 'awesome-cli');
  assert.ok(mapped.selectedSkills.includes('go'));
  assert.equal(mapped.socials.portfolio, 'octocat.dev');
});

test('evaluateProfileReadiness detects placeholder username and passes for developeramjan', () => {
  const placeholderChecks = evaluateProfileReadiness({
    ...DEFAULT_PROFILE,
    username: 'your-username',
  });
  const usernameCheck = placeholderChecks.find((c) => c.id === 'audit-username');
  assert.equal(usernameCheck?.passed, false);

  const readyChecks = evaluateProfileReadiness(DEFAULT_PROFILE);
  assert.equal(DEFAULT_PROFILE.username, 'developeramjan');
  assert.equal(readyChecks.every((c) => c.passed), true);
});
