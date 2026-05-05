--
-- PostgreSQL database dump
--

\restrict 2izgfAzM6enYMDyFdujM0kJJxbA2I9lMX66sAIgFVi9eISWSuHF3KG5p5xG9vPX

-- Dumped from database version 14.22 (Homebrew)
-- Dumped by pg_dump version 14.22 (Homebrew)

-- Started on 2026-05-03 14:33:55 EDT

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- TOC entry 835 (class 1247 OID 16590)
-- Name: attendance_status; Type: TYPE; Schema: public; Owner: savannahomeara
--

CREATE TYPE public.attendance_status AS ENUM (
    'ATTENDED',
    'SAME_DAY_CANCELLATION',
    'CANCELLED_ADVANCE',
    'NO_SHOW'
);


ALTER TYPE public.attendance_status OWNER TO savannahomeara;

--
-- TOC entry 832 (class 1247 OID 16582)
-- Name: lesson_status; Type: TYPE; Schema: public; Owner: savannahomeara
--

CREATE TYPE public.lesson_status AS ENUM (
    'SCHEDULED',
    'COMPLETED',
    'CANCELLED'
);


ALTER TYPE public.lesson_status OWNER TO savannahomeara;

--
-- TOC entry 829 (class 1247 OID 16572)
-- Name: user_role; Type: TYPE; Schema: public; Owner: savannahomeara
--

CREATE TYPE public.user_role AS ENUM (
    'CLIENT',
    'TEACHER',
    'ADMIN',
    'BOSS'
);


ALTER TYPE public.user_role OWNER TO savannahomeara;

--
-- TOC entry 847 (class 1247 OID 16691)
-- Name: userrole; Type: TYPE; Schema: public; Owner: savannahomeara
--

CREATE TYPE public.userrole AS ENUM (
    'ADMIN',
    'BOSS',
    'CLIENT',
    'TEACHER'
);


ALTER TYPE public.userrole OWNER TO savannahomeara;

--
-- TOC entry 3581 (class 2605 OID 16700)
-- Name: CAST (public.userrole AS character varying); Type: CAST; Schema: -; Owner: -
--

CREATE CAST (public.userrole AS character varying) WITH INOUT AS IMPLICIT;


--
-- TOC entry 3501 (class 2605 OID 16699)
-- Name: CAST (character varying AS public.userrole); Type: CAST; Schema: -; Owner: -
--

CREATE CAST (character varying AS public.userrole) WITH INOUT AS IMPLICIT;


SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- TOC entry 212 (class 1259 OID 16612)
-- Name: attendance_records; Type: TABLE; Schema: public; Owner: savannahomeara
--

CREATE TABLE public.attendance_records (
    id uuid NOT NULL,
    lesson_id uuid NOT NULL,
    teacher_id uuid NOT NULL,
    student_id uuid NOT NULL,
    subcategory character varying(255),
    eligible_for_compensation boolean NOT NULL,
    marked_at timestamp with time zone NOT NULL,
    attendance_status character varying NOT NULL,
    status public.attendance_status NOT NULL,
    CONSTRAINT attendance_records_status_check CHECK ((status = ANY (ARRAY['ATTENDED'::public.attendance_status, 'SAME_DAY_CANCELLATION'::public.attendance_status, 'CANCELLED_ADVANCE'::public.attendance_status, 'NO_SHOW'::public.attendance_status]))),
    CONSTRAINT attendance_records_status_value_check CHECK (((attendance_status)::text = ANY ((ARRAY['ATTENDED'::character varying, 'SAME_DAY_CANCELLATION'::character varying, 'CANCELLED_ADVANCE'::character varying, 'NO_SHOW'::character varying])::text[])))
);


ALTER TABLE public.attendance_records OWNER TO savannahomeara;

--
-- TOC entry 209 (class 1259 OID 16388)
-- Name: lesson_notes; Type: TABLE; Schema: public; Owner: savannahomeara
--

CREATE TABLE public.lesson_notes (
    id uuid NOT NULL,
    lesson_id uuid NOT NULL,
    teacher_id uuid NOT NULL,
    note_content text,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone
);


ALTER TABLE public.lesson_notes OWNER TO savannahomeara;

--
-- TOC entry 210 (class 1259 OID 16395)
-- Name: lessons; Type: TABLE; Schema: public; Owner: savannahomeara
--

CREATE TABLE public.lessons (
    id uuid NOT NULL,
    teacher_id uuid NOT NULL,
    student_id uuid NOT NULL,
    scheduled_at timestamp with time zone NOT NULL,
    duration_minutes integer NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone,
    lesson_status character varying NOT NULL,
    status public.lesson_status NOT NULL,
    CONSTRAINT lesson_status_value_check CHECK (((lesson_status)::text = ANY ((ARRAY['SCHEDULED'::character varying, 'COMPLETED'::character varying, 'CANCELLED'::character varying])::text[]))),
    CONSTRAINT lessons_status_check CHECK ((status = ANY (ARRAY['SCHEDULED'::public.lesson_status, 'COMPLETED'::public.lesson_status, 'CANCELLED'::public.lesson_status])))
);


ALTER TABLE public.lessons OWNER TO savannahomeara;

--
-- TOC entry 213 (class 1259 OID 16787)
-- Name: memos; Type: TABLE; Schema: public; Owner: savannahomeara
--

CREATE TABLE public.memos (
    id uuid NOT NULL,
    author_id uuid NOT NULL,
    audience character varying NOT NULL,
    memo_content character varying NOT NULL,
    subcategory character varying,
    created_at timestamp with time zone NOT NULL,
    updated_at timestamp with time zone
);


ALTER TABLE public.memos OWNER TO savannahomeara;

--
-- TOC entry 211 (class 1259 OID 16527)
-- Name: users; Type: TABLE; Schema: public; Owner: savannahomeara
--

CREATE TABLE public.users (
    id uuid NOT NULL,
    email character varying(255) NOT NULL,
    password_hash character varying(255) NOT NULL,
    user_role character varying(255) NOT NULL,
    is_active boolean NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone,
    first_name character varying(255) NOT NULL,
    last_name character varying(255) NOT NULL,
    CONSTRAINT user_role_value_check CHECK (((user_role)::text = ANY ((ARRAY['CLIENT'::character varying, 'TEACHER'::character varying, 'ADMIN'::character varying, 'BOSS'::character varying])::text[])))
);


ALTER TABLE public.users OWNER TO savannahomeara;

--
-- TOC entry 3753 (class 0 OID 16612)
-- Dependencies: 212
-- Data for Name: attendance_records; Type: TABLE DATA; Schema: public; Owner: savannahomeara
--

COPY public.attendance_records (id, lesson_id, teacher_id, student_id, subcategory, eligible_for_compensation, marked_at, attendance_status, status) FROM stdin;
\.


--
-- TOC entry 3750 (class 0 OID 16388)
-- Dependencies: 209
-- Data for Name: lesson_notes; Type: TABLE DATA; Schema: public; Owner: savannahomeara
--

COPY public.lesson_notes (id, lesson_id, teacher_id, note_content, created_at, updated_at) FROM stdin;
\.


--
-- TOC entry 3751 (class 0 OID 16395)
-- Dependencies: 210
-- Data for Name: lessons; Type: TABLE DATA; Schema: public; Owner: savannahomeara
--

COPY public.lessons (id, teacher_id, student_id, scheduled_at, duration_minutes, created_at, updated_at, lesson_status, status) FROM stdin;
\.


--
-- TOC entry 3754 (class 0 OID 16787)
-- Dependencies: 213
-- Data for Name: memos; Type: TABLE DATA; Schema: public; Owner: savannahomeara
--

COPY public.memos (id, author_id, audience, memo_content, subcategory, created_at, updated_at) FROM stdin;
\.


--
-- TOC entry 3752 (class 0 OID 16527)
-- Dependencies: 211
-- Data for Name: users; Type: TABLE DATA; Schema: public; Owner: savannahomeara
--

COPY public.users (id, email, password_hash, user_role, is_active, created_at, updated_at, first_name, last_name) FROM stdin;
53493653-e0a2-4dbd-a590-78a2aff31ee1	teacher1@inspireme.local	$2a$10$qUK2Sp9C9T/EnN7HeTPkQ.fbF/sWtdmHzbziLh4/W4Qwdef0KMlaW	TEACHER	t	2026-04-12 08:24:43.225584-04	2026-04-12 08:24:43.225973-04	Teacher	One
3c04c99f-46d3-4d52-9ac0-72f2034a1bdc	admin1@inspireme.local	$2a$10$d.8jgF.Ut48Wddz2Roy.Xe03S4ItWMTBMTqnSfuQ/2K6DLHrAdf56	ADMIN	t	2026-04-12 08:24:43.343816-04	2026-04-12 08:24:43.343827-04	Admin	One
bc32d0e1-0ba7-4556-8100-3b098511e8d2	boss1@inspireme.local	$2a$10$d0vyIIhfnPRDTqfBHOQuFOlWEsadH/DlPcsD4VtcRaXa/g6MmNN4i	BOSS	t	2026-04-12 08:24:43.435915-04	2026-04-12 08:24:43.435927-04	Boss	One
4b4412bc-cc44-4494-815c-286abd6027b9	client1@inspireme.local	$2a$10$tS7UdJc2r.kf3itf08WYEeMNlB3MtxeglxlzPwat6Ut89RfI4ukne	CLIENT	t	2026-04-12 08:24:43.531376-04	2026-04-12 08:24:43.531389-04	Client	One
\.


--
-- TOC entry 3599 (class 2606 OID 16618)
-- Name: attendance_records attendance_record_pk; Type: CONSTRAINT; Schema: public; Owner: savannahomeara
--

ALTER TABLE ONLY public.attendance_records
    ADD CONSTRAINT attendance_record_pk PRIMARY KEY (id);


--
-- TOC entry 3601 (class 2606 OID 16620)
-- Name: attendance_records attendance_record_unique; Type: CONSTRAINT; Schema: public; Owner: savannahomeara
--

ALTER TABLE ONLY public.attendance_records
    ADD CONSTRAINT attendance_record_unique UNIQUE (lesson_id);


--
-- TOC entry 3591 (class 2606 OID 16394)
-- Name: lesson_notes lesson_notes_pk; Type: CONSTRAINT; Schema: public; Owner: savannahomeara
--

ALTER TABLE ONLY public.lesson_notes
    ADD CONSTRAINT lesson_notes_pk PRIMARY KEY (id);


--
-- TOC entry 3603 (class 2606 OID 16793)
-- Name: memos memos_pk; Type: CONSTRAINT; Schema: public; Owner: savannahomeara
--

ALTER TABLE ONLY public.memos
    ADD CONSTRAINT memos_pk PRIMARY KEY (id);


--
-- TOC entry 3593 (class 2606 OID 16399)
-- Name: lessons newtable_pk; Type: CONSTRAINT; Schema: public; Owner: savannahomeara
--

ALTER TABLE ONLY public.lessons
    ADD CONSTRAINT newtable_pk PRIMARY KEY (id);


--
-- TOC entry 3595 (class 2606 OID 16533)
-- Name: users user_pk; Type: CONSTRAINT; Schema: public; Owner: savannahomeara
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT user_pk PRIMARY KEY (id);


--
-- TOC entry 3597 (class 2606 OID 16752)
-- Name: users user_unique; Type: CONSTRAINT; Schema: public; Owner: savannahomeara
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT user_unique UNIQUE (email);


--
-- TOC entry 3608 (class 2606 OID 16721)
-- Name: attendance_records attendance_records_lessons_fk; Type: FK CONSTRAINT; Schema: public; Owner: savannahomeara
--

ALTER TABLE ONLY public.attendance_records
    ADD CONSTRAINT attendance_records_lessons_fk FOREIGN KEY (lesson_id) REFERENCES public.lessons(id);


--
-- TOC entry 3609 (class 2606 OID 16726)
-- Name: attendance_records attendance_records_users_fk; Type: FK CONSTRAINT; Schema: public; Owner: savannahomeara
--

ALTER TABLE ONLY public.attendance_records
    ADD CONSTRAINT attendance_records_users_fk FOREIGN KEY (teacher_id) REFERENCES public.users(id);


--
-- TOC entry 3610 (class 2606 OID 16731)
-- Name: attendance_records attendance_records_users_fk_1; Type: FK CONSTRAINT; Schema: public; Owner: savannahomeara
--

ALTER TABLE ONLY public.attendance_records
    ADD CONSTRAINT attendance_records_users_fk_1 FOREIGN KEY (student_id) REFERENCES public.users(id);


--
-- TOC entry 3604 (class 2606 OID 16711)
-- Name: lesson_notes lesson_notes_lessons_fk; Type: FK CONSTRAINT; Schema: public; Owner: savannahomeara
--

ALTER TABLE ONLY public.lesson_notes
    ADD CONSTRAINT lesson_notes_lessons_fk FOREIGN KEY (lesson_id) REFERENCES public.lessons(id);


--
-- TOC entry 3605 (class 2606 OID 16716)
-- Name: lesson_notes lesson_notes_users_fk; Type: FK CONSTRAINT; Schema: public; Owner: savannahomeara
--

ALTER TABLE ONLY public.lesson_notes
    ADD CONSTRAINT lesson_notes_users_fk FOREIGN KEY (teacher_id) REFERENCES public.users(id);


--
-- TOC entry 3606 (class 2606 OID 16701)
-- Name: lessons lessons_users_fk; Type: FK CONSTRAINT; Schema: public; Owner: savannahomeara
--

ALTER TABLE ONLY public.lessons
    ADD CONSTRAINT lessons_users_fk FOREIGN KEY (teacher_id) REFERENCES public.users(id);


--
-- TOC entry 3607 (class 2606 OID 16706)
-- Name: lessons lessons_users_fk_1; Type: FK CONSTRAINT; Schema: public; Owner: savannahomeara
--

ALTER TABLE ONLY public.lessons
    ADD CONSTRAINT lessons_users_fk_1 FOREIGN KEY (student_id) REFERENCES public.users(id);


-- Completed on 2026-05-03 14:33:57 EDT

--
-- PostgreSQL database dump complete
--

\unrestrict 2izgfAzM6enYMDyFdujM0kJJxbA2I9lMX66sAIgFVi9eISWSuHF3KG5p5xG9vPX

