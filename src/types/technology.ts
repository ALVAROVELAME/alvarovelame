import type { IconName } from './common';

export type TechKey =
  | 'react'
  | 'typescript'
  | 'vite'
  | 'reactrouter'
  | 'axios'
  | 'css3'
  | 'java'
  | 'springboot'
  | 'csharp'
  | 'dotnet'
  | 'nodejs'
  | 'fastify'
  | 'jwt'
  | 'swagger'
  | 'zod'
  | 'mariadb'
  | 'mysql'
  | 'mongodb'
  | 'mongoose'
  | 'hibernate'
  | 'junit'
  | 'springsecurity'
  | 'springdata'
  | 'springmail'
  | 'maven'
  | 'exceljs'
  | 'jsdom'
  | 'mockito'
  | 'mockmvc'
  | 'testcontainers'
  | 'jacoco'
  | 'docker'
  | 'nginx'
  | 'letsencrypt'
  | 'githubactions'
  | 'github'
  | 'vercel'
  | 'oraclecloud'
  | 'jest'
  | 'tailwindcss'
  | 'vitest'
  | 'testinglibrary'
  | 'xunit'
  | 'efcore'
  | 'sqlite'
  | 'mailkit'
  | 'bcrypt'
  | 'fluentassertions'
  | 'coverlet'
  | 'eslint';

export type TechCategory = 'Frontend' | 'Backend' | 'Dados' | 'DevOps' | 'Qualidade';

export interface SkillGroup {
  title: string;
  icon: IconName;
  items: string[];
}

export interface Tech {
  label: string;
  category: TechCategory;
  note: string;
  src: string;
}
